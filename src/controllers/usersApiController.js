const User = require('../models/User');
const bcrypt = require('bcrypt');

// ========== CREATE Operations ==========

// POST /api/users/insertOne - Створення одного користувача
const insertOne = async (req, res) => {
    try {
        const { email, password, name } = req.body;

        // Валідація обов'язкових полів
        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                message: 'Email, пароль та ім\'я є обов\'язковими'
            });
        }

        // Перевірка чи користувач вже існує
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Користувач з таким email вже існує'
            });
        }

        // Хешування пароля
        const hashedPassword = await bcrypt.hash(password, 10);

        // Створення документа
        const newUser = new User({
            email: email.toLowerCase(),
            password: hashedPassword,
            name
        });

        const savedUser = await newUser.save();

        res.status(201).json({
            success: true,
            message: 'Користувач успішно створений',
            data: {
                _id: savedUser._id,
                email: savedUser.email,
                name: savedUser.name,
                createdAt: savedUser.createdAt
            }
        });
    } catch (error) {
        console.error('Помилка insertOne:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при створенні користувача',
            error: error.message
        });
    }
};

// POST /api/users/insertMany - Створення багатьох користувачів
const insertMany = async (req, res) => {
    try {
        const { users } = req.body;

        if (!Array.isArray(users) || users.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Необхідно передати масив користувачів'
            });
        }

        // Хешування паролів для всіх користувачів
        const usersToInsert = await Promise.all(
            users.map(async (user) => ({
                email: user.email.toLowerCase(),
                password: await bcrypt.hash(user.password, 10),
                name: user.name
            }))
        );

        // Вставка багатьох документів
        const insertedUsers = await User.insertMany(usersToInsert, { ordered: false });

        res.status(201).json({
            success: true,
            message: `Успішно створено ${insertedUsers.length} користувачів`,
            data: insertedUsers.map(user => ({
                _id: user._id,
                email: user.email,
                name: user.name,
                createdAt: user.createdAt
            })),
            count: insertedUsers.length
        });
    } catch (error) {
        console.error('Помилка insertMany:', error);

        // Обробка помилки дублікатів
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Деякі користувачі з такими email вже існують',
                error: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: 'Помилка сервера при створенні користувачів',
            error: error.message
        });
    }
};

// ========== READ Operations ==========

// GET /api/users - Отримання користувачів з розширеними опціями
const findUsers = async (req, res) => {
    try {
        const {
            filter = '{}',
            projection = '',
            sort = '-createdAt',
            limit = '10',
            skip = '0'
        } = req.query;

        // Парсинг фільтра
        let parsedFilter = {};
        try {
            parsedFilter = JSON.parse(filter);
        } catch (e) {
            parsedFilter = {};
        }

        // Побудова запиту
        let query = User.find(parsedFilter);

        // Projection (які поля повертати)
        if (projection) {
            query = query.select(projection);
        } else {
            query = query.select('-password'); // За замовчуванням без пароля
        }

        // Сортування
        if (sort) {
            query = query.sort(sort);
        }

        // Пагінація
        const limitNum = parseInt(limit);
        const skipNum = parseInt(skip);
        query = query.limit(limitNum).skip(skipNum);

        // Виконання запиту
        const users = await query.lean();
        const total = await User.countDocuments(parsedFilter);

        res.status(200).json({
            success: true,
            data: users,
            count: users.length,
            total: total,
            page: Math.floor(skipNum / limitNum) + 1,
            pages: Math.ceil(total / limitNum)
        });
    } catch (error) {
        console.error('Помилка findUsers:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при отриманні користувачів',
            error: error.message
        });
    }
};

// GET /api/users/:id - Отримання одного користувача
const findOne = async (req, res) => {
    try {
        const { id } = req.params;
        const { projection = '' } = req.query;

        let query = User.findById(id);

        if (projection) {
            query = query.select(projection);
        } else {
            query = query.select('-password');
        }

        const user = await query.lean();

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Користувача не знайдено'
            });
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        console.error('Помилка findOne:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при отриманні користувача',
            error: error.message
        });
    }
};

// ========== UPDATE Operations ==========

// PATCH /api/users/updateOne/:id - Оновлення одного документа
const updateOne = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // Заборона оновлення пароля через цей маршрут
        if (updateData.password) {
            delete updateData.password;
        }

        // Заборона зміни email (якщо потрібно)
        if (updateData.email) {
            updateData.email = updateData.email.toLowerCase();
        }

        const updatedUser = await User.findByIdAndUpdate(
            id,
            { $set: updateData },
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'Користувача не знайдено'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Користувач успішно оновлений',
            data: updatedUser
        });
    } catch (error) {
        console.error('Помилка updateOne:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при оновленні користувача',
            error: error.message
        });
    }
};

// PATCH /api/users/updateMany - Оновлення багатьох документів
const updateMany = async (req, res) => {
    try {
        const { filter, update } = req.body;

        if (!filter || !update) {
            return res.status(400).json({
                success: false,
                message: 'Необхідно передати filter та update'
            });
        }

        // Заборона оновлення пароля
        if (update.password || update.$set?.password) {
            return res.status(400).json({
                success: false,
                message: 'Оновлення пароля заборонено через цей маршрут'
            });
        }

        const result = await User.updateMany(filter, update, { runValidators: true });

        res.status(200).json({
            success: true,
            message: 'Користувачі успішно оновлені',
            matchedCount: result.matchedCount,
            modifiedCount: result.modifiedCount
        });
    } catch (error) {
        console.error('Помилка updateMany:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при оновленні користувачів',
            error: error.message
        });
    }
};

// PUT /api/users/replaceOne/:id - Заміна одного документа
const replaceOne = async (req, res) => {
    try {
        const { id } = req.params;
        const newData = req.body;

        // Валідація обов'язкових полів
        if (!newData.email || !newData.name) {
            return res.status(400).json({
                success: false,
                message: 'Email та ім\'я є обов\'язковими для заміни'
            });
        }

        // Якщо передано новий пароль, хешуємо його
        if (newData.password) {
            newData.password = await bcrypt.hash(newData.password, 10);
        }

        newData.email = newData.email.toLowerCase();

        const replacedUser = await User.findOneAndReplace(
            { _id: id },
            newData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!replacedUser) {
            return res.status(404).json({
                success: false,
                message: 'Користувача не знайдено'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Користувач успішно замінений',
            data: replacedUser
        });
    } catch (error) {
        console.error('Помилка replaceOne:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при заміні користувача',
            error: error.message
        });
    }
};

// ========== DELETE Operations ==========

// DELETE /api/users/deleteOne/:id - Видалення одного користувача
const deleteOne = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedUser = await User.findByIdAndDelete(id).select('-password');

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: 'Користувача не знайдено'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Користувач успішно видалений',
            data: deletedUser
        });
    } catch (error) {
        console.error('Помилка deleteOne:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при видаленні користувача',
            error: error.message
        });
    }
};

// DELETE /api/users/deleteMany - Видалення багатьох користувачів
const deleteMany = async (req, res) => {
    try {
        const { filter } = req.body;

        if (!filter || Object.keys(filter).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Необхідно передати filter для видалення. Для видалення всіх передайте {"filter": {}}'
            });
        }

        const result = await User.deleteMany(filter);

        res.status(200).json({
            success: true,
            message: 'Користувачі успішно видалені',
            deletedCount: result.deletedCount
        });
    } catch (error) {
        console.error('Помилка deleteMany:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при видаленні користувачів',
            error: error.message
        });
    }
};

module.exports = {
    // Create
    insertOne,
    insertMany,
    // Read
    findUsers,
    findOne,
    // Update
    updateOne,
    updateMany,
    replaceOne,
    // Delete
    deleteOne,
    deleteMany
};

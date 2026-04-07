// Контролер для управління користувачами
const User = require('../models/User');

// GET /users - Отримати всіх користувачів з MongoDB (PUG)
const getUsers = async (req, res) => {
    try {
        // Отримуємо всіх користувачів з MongoDB
        const users = await User.find({}).select('-password').lean();

        res.render('users', {
            title: 'Список користувачів з MongoDB',
            users: users,
            totalUsers: users.length
        });
    } catch (error) {
        console.error('Помилка отримання користувачів:', error);
        res.status(500).render('users', {
            title: 'Помилка',
            users: [],
            error: 'Помилка завантаження користувачів з бази даних'
        });
    }
};

// POST /users - Створити нового користувача
const createUser = (req, res) => {
    res.send('Post users route');
};

// GET /users/:userId - Отримати користувача за ID з MongoDB (PUG)
const getUserById = async (req, res) => {
    try {
        const { userId } = req.params;

        // Отримуємо користувача з MongoDB за ID
        const user = await User.findById(userId).select('-password').lean();

        if (!user) {
            return res.status(404).render('user-detail', {
                title: 'Користувача не знайдено',
                error: `Користувача з ID ${userId} не знайдено`
            });
        }

        res.render('user-detail', {
            title: `Деталі користувача: ${user.name}`,
            user: user
        });
    } catch (error) {
        console.error('Помилка отримання користувача:', error);
        res.status(500).render('user-detail', {
            title: 'Помилка',
            error: 'Помилка завантаження даних користувача'
        });
    }
};

// PUT /users/:userId - Оновити користувача за ID
const updateUser = (req, res) => {
    const { userId } = req.params;
    res.send(`Put user by Id route: ${userId}`);
};

// DELETE /users/:userId - Видалити користувача за ID
const deleteUser = (req, res) => {
    const { userId } = req.params;
    res.send(`Delete user by Id route: ${userId}`);
};

module.exports = {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
};

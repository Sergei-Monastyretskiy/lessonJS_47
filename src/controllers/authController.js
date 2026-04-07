const bcrypt = require('bcrypt');
const passport = require('passport');
const User = require('../models/User');

// Реєстрація нового користувача
const register = async (req, res) => {
    try {
        const { email, password, name } = req.body;

        // Перевірка наявності обов'язкових полів
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email та пароль є обов\'язковими'
            });
        }

        // Перевірка чи користувач вже існує в MongoDB
        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'Користувач з таким email вже існує'
            });
        }

        // Хешування пароля
        const hashedPassword = await bcrypt.hash(password, 10);

        // Створення нового користувача
        const newUser = new User({
            email: email.toLowerCase(),
            password: hashedPassword,
            name: name || email.split('@')[0]
        });

        // Збереження користувача в MongoDB
        await newUser.save();

        res.status(201).json({
            success: true,
            message: 'Користувача успішно зареєстровано',
            user: {
                id: newUser.id,
                email: newUser.email,
                name: newUser.name
            }
        });
    } catch (error) {
        console.error('Помилка реєстрації:', error);

        // Обробка помилок валідації Mongoose
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Помилка сервера при реєстрації'
        });
    }
};

// Вхід користувача
const login = (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Помилка сервера при авторизації'
            });
        }

        if (!user) {
            return res.status(401).json({
                success: false,
                message: info.message || 'Невірний email або пароль'
            });
        }

        req.logIn(user, (err) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Помилка при створенні сесії'
                });
            }

            return res.status(200).json({
                success: true,
                message: 'Успішний вхід',
                user: { id: user.id, email: user.email, name: user.name }
            });
        });
    })(req, res, next);
};

// Вихід користувача
const logout = (req, res) => {
    req.logout((err) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Помилка при виході'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Успішний вихід'
        });
    });
};

// Отримання поточного користувача
const getCurrentUser = (req, res) => {
    if (req.isAuthenticated()) {
        res.status(200).json({
            success: true,
            user: {
                id: req.user.id,
                email: req.user.email,
                name: req.user.name
            }
        });
    } else {
        res.status(401).json({
            success: false,
            message: 'Користувач не авторизований'
        });
    }
};

// Отримання всіх користувачів (для тестування)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({}).select('-password').lean();

        res.status(200).json({
            success: true,
            users,
            count: users.length
        });
    } catch (error) {
        console.error('Помилка отримання користувачів:', error);
        res.status(500).json({
            success: false,
            message: 'Помилка сервера при отриманні користувачів'
        });
    }
};

module.exports = {
    register,
    login,
    logout,
    getCurrentUser,
    getAllUsers
};

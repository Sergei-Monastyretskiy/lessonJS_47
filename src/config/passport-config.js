const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/User');

function initialize(passport) {
    // Конфігурація локальної стратегії
    const authenticateUser = async (email, password, done) => {
        try {
            // Пошук користувача за email в MongoDB
            const user = await User.findOne({ email: email.toLowerCase() });

            if (!user) {
                return done(null, false, { message: 'Користувача з таким email не знайдено' });
            }

            // Перевірка пароля за допомогою методу моделі
            const isMatch = await user.comparePassword(password);

            if (isMatch) {
                // Оновлення lastLogin
                user.lastLogin = new Date();
                await user.save();
                return done(null, user);
            } else {
                return done(null, false, { message: 'Невірний пароль' });
            }
        } catch (error) {
            return done(error);
        }
    };

    passport.use(new LocalStrategy({ usernameField: 'email' }, authenticateUser));

    // Серіалізація користувача в сесію (зберігаємо тільки ID)
    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    // Десеріалізація користувача з сесії (отримуємо з MongoDB за ID)
    passport.deserializeUser(async (id, done) => {
        try {
            const user = await User.findById(id);
            done(null, user);
        } catch (error) {
            done(error, null);
        }
    });
}

module.exports = { initialize };

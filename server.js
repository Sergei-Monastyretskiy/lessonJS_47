require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 3000;

// Підключення до MongoDB та запуск сервера
const startServer = async () => {
    try {
        // Підключення до MongoDB
        await connectDB();

        // Запуск Express сервера
        app.listen(PORT, () => {
            console.log(`✓ Сервер запущено на http://localhost:${PORT}`);
            console.log(`  Середовище: ${process.env.NODE_ENV || 'development'}`);
        });
    } catch (error) {
        console.error('✗ Не вдалося запустити сервер:', error);
        process.exit(1);
    }
};

startServer();

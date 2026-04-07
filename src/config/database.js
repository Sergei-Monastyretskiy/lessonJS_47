const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/express-auth-db';

        await mongoose.connect(mongoURI);

        console.log('✓ MongoDB підключено успішно');
        console.log(`  База даних: ${mongoose.connection.name}`);
        console.log(`  Host: ${mongoose.connection.host}`);
    } catch (error) {
        console.error('✗ Помилка підключення до MongoDB:', error.message);
        process.exit(1);
    }
};

// Обробка подій підключення
mongoose.connection.on('connected', () => {
    console.log('Mongoose підключено до MongoDB');
});

mongoose.connection.on('error', (err) => {
    console.error('Помилка Mongoose:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose відключено від MongoDB');
});

// Graceful shutdown
process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('MongoDB з\'єднання закрито через завершення додатку');
    process.exit(0);
});

module.exports = connectDB;

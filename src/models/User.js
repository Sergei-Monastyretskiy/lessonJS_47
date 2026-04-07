const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email є обов\'язковим'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Будь ласка, введіть коректний email']
    },
    password: {
        type: String,
        required: [true, 'Пароль є обов\'язковим'],
        minlength: [6, 'Пароль повинен містити мінімум 6 символів']
    },
    name: {
        type: String,
        required: [true, 'Ім\'я є обов\'язковим'],
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    lastLogin: {
        type: Date
    }
}, {
    timestamps: true
});

// Метод для порівняння паролів
userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        return await bcrypt.compare(candidatePassword, this.password);
    } catch (error) {
        throw new Error('Помилка при порівнянні паролів');
    }
};

// Віртуальне поле для отримання ID як рядка
userSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

// Переконатися, що віртуальні поля включені при конвертації в JSON
userSchema.set('toJSON', {
    virtuals: true,
    transform: function (doc, ret) {
        delete ret.password;
        delete ret.__v;
        return ret;
    }
});

const User = mongoose.model('User', userSchema);

module.exports = User;

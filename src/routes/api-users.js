const express = require('express');
const router = express.Router();
const usersApiController = require('../controllers/usersApiController');
const { isAuthenticated } = require('../middleware/auth');

// ========== CREATE Operations ==========

// POST /api/users/insertOne - Створення одного користувача
router.post('/insertOne', usersApiController.insertOne);

// POST /api/users/insertMany - Створення багатьох користувачів
router.post('/insertMany', usersApiController.insertMany);

// ========== READ Operations ==========

// GET /api/users - Отримання користувачів з фільтрацією та projection
router.get('/', usersApiController.findUsers);

// GET /api/users/:id - Отримання одного користувача
router.get('/:id', usersApiController.findOne);

// ========== UPDATE Operations ==========

// PATCH /api/users/updateOne/:id - Оновлення одного документа
router.patch('/updateOne/:id', usersApiController.updateOne);

// PATCH /api/users/updateMany - Оновлення багатьох документів
router.patch('/updateMany', usersApiController.updateMany);

// PUT /api/users/replaceOne/:id - Заміна одного документа
router.put('/replaceOne/:id', usersApiController.replaceOne);

// ========== DELETE Operations ==========

// DELETE /api/users/deleteOne/:id - Видалення одного користувача
router.delete('/deleteOne/:id', usersApiController.deleteOne);

// DELETE /api/users/deleteMany - Видалення багатьох користувачів
router.delete('/deleteMany', usersApiController.deleteMany);

module.exports = router;

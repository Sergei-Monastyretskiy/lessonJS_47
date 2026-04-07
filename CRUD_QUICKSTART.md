# 🚀 Швидкий старт - CRUD API

Це швидкий гайд для початку роботи з CRUD API проекту.

## ⚡ Швидке тестування (2 хвилини)

### Крок 1: Запустіть сервер
```powershell
npm start
```

Очікуваний вивід:
```
✓ MongoDB підключено успішно
✓ Сервер запущено на http://localhost:3000
```

### Крок 2: Запустіть автоматичні тести (в новому терміналі)
```powershell
node test-crud-api.js
```

Очікуваний результат: **9/9 тестів пройдено** ✅

---

## 🎯 Ручне тестування в PowerShell

### 1. Створити користувача
```powershell
$user = @{
    email = "test@example.com"
    password = "pass123"
    name = "Test User"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/insertOne" `
    -Method Post -Body $user -ContentType "application/json"
```

### 2. Отримати всіх користувачів
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/users?limit=5"
```

### 3. Оновити користувача
```powershell
# Замініть YOUR_USER_ID на реальний ID з попереднього кроку
$update = @{ name = "Updated Name" } | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/updateOne/YOUR_USER_ID" `
    -Method Patch -Body $update -ContentType "application/json"
```

### 4. Видалити користувача
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/users/deleteOne/YOUR_USER_ID" `
    -Method Delete
```

---

## 📖 Детальна документація

Для повної інформації дивіться:

1. **[CRUD_API.md](CRUD_API.md)** - Всі endpoints з прикладами
2. **[CRUD_TESTING.md](CRUD_TESTING.md)** - Повні інструкції з тестування
3. **[README.md](README.md)** - Загальна інформація про проект

---

## 🔑 Всі доступні CRUD операції

| Операція | Endpoint | Метод |
|----------|----------|-------|
| Створити одного | `/api/users/insertOne` | POST |
| Створити багато | `/api/users/insertMany` | POST |
| Отримати всіх | `/api/users` | GET |
| Отримати одного | `/api/users/:id` | GET |
| Оновити одного | `/api/users/updateOne/:id` | PATCH |
| Оновити багато | `/api/users/updateMany` | PATCH |
| Замінити одного | `/api/users/replaceOne/:id` | PUT |
| Видалити одного | `/api/users/deleteOne/:id` | DELETE |
| Видалити багато | `/api/users/deleteMany` | DELETE |

---

## ⚙️ Налаштування

Переконайтесь, що файл `.env` містить правильне підключення до MongoDB:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/express-auth-db
PORT=3000
SESSION_SECRET=your-secret-key-here
NODE_ENV=development
```

---

## 🆘 Проблеми?

**Сервер не запускається:**
- Перевірте `.env` файл
- Перевірте підключення до MongoDB Atlas

**Тести не проходять:**
- Переконайтесь, що сервер запущений
- Перевірте, що порт 3000 вільний

**Детальніше:** [CRUD_TESTING.md - Помилки та їх вирішення](CRUD_TESTING.md#помилки-та-їх-вирішення)

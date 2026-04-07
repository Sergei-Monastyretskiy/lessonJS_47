# 🚀 Швидкий старт - Passport.js + MongoDB Atlas

## Крок 1: Встановлення
```bash
npm install
```

## Крок 2: Налаштування MongoDB Atlas

### Варіант A: MongoDB Atlas (рекомендовано)
1. Створіть акаунт на [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Створіть безкоштовний кластер
3. Отримайте Connection String
4. Створіть `.env` файл:
```bash
cp .env.example .env
```
5. Вставте ваш Connection String в `.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/express-auth-db
```

Детальні інструкції: **[MONGODB_SETUP.md](MONGODB_SETUP.md)**

### Варіант B: Локальний MongoDB
Встановіть MongoDB локально та використовуйте:
```env
MONGODB_URI=mongodb://localhost:27017/express-auth-db
```

## Крок 3: Запуск сервера
```bash
npm start
```

При успіху побачите:
```
✓ MongoDB підключено успішно
✓ Сервер запущено на http://localhost:3000
```

## Крок 3: Тестування

### Перегляд користувачів в браузері

**Відкрийте:** `http://localhost:3000/users`

Побачите список користувачів з MongoDB (спочатку порожній)

### Автоматичне тестування
У новому терміналі:
```bash
node test-api.js
```

### Ручне тестування (PowerShell)

**1. Реєстрація:**
```powershell
$body = @{email="test@example.com";password="test123";name="Test User"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/register" -Method Post -Body $body -ContentType "application/json"
```

**2. Вхід:**
```powershell
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$body = @{email="test@example.com";password="test123"} | ConvertTo-Json
Invoke-RestMethod "http://localhost:3000/auth/login" -Method Post -Body $body -ContentType "application/json" -WebSession $session -SessionVariable session
```

**3. Захищений маршрут:**
```powershell
Invoke-RestMethod "http://localhost:3000/auth/protected" -Method Get -WebSession $session
```

**4. Вихід:**
```powershell
Invoke-RestMethod "http://localhost:3000/auth/logout" -Method Post -WebSession $session
```

## 📋 Доступні маршрути

### Відображення даних з MongoDB:
- `GET /users` - Список користувачів (PUG, HTML)
- `GET /users/:id` - Деталі користувача (PUG, HTML)

### API:
- `POST /auth/register` - Реєстрація
- `POST /auth/login` - Вхід
- `POST /auth/logout` - Вихід
- `GET /auth/protected` - Захищений маршрут (потрібна авторизація)
- `GET /auth/me` - Поточний користувач
- `GET /auth/users` - Список користувачів (JSON)

## 📚 Детальна документація

- **[README.md](README.md)** - Основна документація
- **[MONGODB_SETUP.md](MONGODB_SETUP.md)** - Налаштування MongoDB Atlas
- **[MONGODB_INTEGRATION.md](MONGODB_INTEGRATION.md)** - Опис інтеграції
- **[AUTH_README.md](AUTH_README.md)** - Детальна документація авторизації
- **[TESTING_EXAMPLES.md](TESTING_EXAMPLES.md)** - Приклади тестування

## ✅ Що реалізовано

### Попередня версія:
- ✅ Passport.js з локальною стратегією (email + пароль)
- ✅ Express Session з cookies
- ✅ Bcrypt для хешування паролів
- ✅ Middleware для захисту маршрутів
- ✅ Маршрути реєстрації, входу, виходу
- ✅ Захищений маршрут `/auth/protected`

### Поточна версія (MongoDB):
- ✅ Інтеграція MongoDB Atlas через Mongoose
- ✅ Mongoose модель User з валідацією
- ✅ Збереження користувачів в хмарній БД
- ✅ Маршрути для відображення даних з MongoDB
- ✅ PUG шаблони з даними з бази
- ✅ Операції читання (Read) з MongoDB
- ✅ Повна інтеграція Passport з MongoDB

## 🔐 Безпека

- Паролі хешуються за допомогою bcrypt
- Cookies з httpOnly для захисту від XSS
- Перевірка авторизації через Passport middleware
- **ВАЖЛИВО:** Змініть секретний ключ в `src/app.js` для production!

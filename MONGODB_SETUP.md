# Налаштування MongoDB Atlas

## 📋 Зміст
- [Створення облікового запису](#створення-облікового-запису)
- [Створення кластера](#створення-кластера)
- [Налаштування доступу](#налаштування-доступу)
- [Отримання Connection String](#отримання-connection-string)
- [Конфігурація проекту](#конфігурація-проекту)

## 1. Створення облікового запису MongoDB Atlas

1. Перейдіть на [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Натисніть **"Try Free"** або **"Sign In"**
3. Зареєструйтесь через email або Google

## 2. Створення кластера

1. Після входу натисніть **"Build a Database"**
2. Виберіть **FREE** план (M0 Sandbox)
3. Виберіть хмарного провайдера та регіон (наприклад, AWS, Frankfurt)
4. Назвіть кластер (наприклад, `Cluster0`)
5. Натисніть **"Create Cluster"**

## 3. Налаштування доступу

### 3.1. Додавання IP-адреси

1. У бічному меню виберіть **"Network Access"**
2. Натисніть **"Add IP Address"**
3. Виберіть:
   - **"Add Current IP Address"** - для поточної IP
   - **"Allow Access from Anywhere"** (`0.0.0.0/0`) - для тестування (НЕ рекомендується для production)
4. Натисніть **"Confirm"**

### 3.2. Створення користувача бази даних

1. У бічному меню виберіть **"Database Access"**
2. Натисніть **"Add New Database User"**
3. Виберіть **"Password"** як метод авторизації
4. Введіть:
   - **Username**: ваш логін (наприклад, `myuser`)
   - **Password**: надійний пароль (збережіть його!)
5. Виберіть права: **"Read and write to any database"**
6. Натисніть **"Add User"**

## 4. Отримання Connection String

1. Поверніться до **"Database"** у бічному меню
2. Натисніть **"Connect"** біля вашого кластера
3. Виберіть **"Connect your application"**
4. Виберіть:
   - **Driver**: Node.js
   - **Version**: 5.5 або новіша
5. Скопіюйте Connection String, він виглядає так:
   ```
   mongodb+srv://myuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## 5. Конфігурація проекту

### 5.1. Створіть файл `.env`

У кореневій директорії проекту створіть файл `.env` (якщо його ще немає):

```bash
cp .env.example .env
```

### 5.2. Вставте Connection String

Відкрийте `.env` та замініть значення `MONGODB_URI`:

```env
MONGODB_URI=mongodb+srv://myuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/express-auth-db?retryWrites=true&w=majority
```

**Важливо:**
- Замініть `<password>` на ваш справжній пароль
- Замініть `myuser` на ваше ім'я користувача
- `express-auth-db` - назва вашої бази даних (можна змінити)

### 5.3. Приклад готового `.env`

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://myuser:SecurePassword123@cluster0.abc123.mongodb.net/express-auth-db?retryWrites=true&w=majority

# Server Configuration
PORT=3000
NODE_ENV=development

# Session Secret
SESSION_SECRET=your-super-secret-random-string-here
```

## 6. Встановлення залежностей

```bash
npm install
```

## 7. Запуск проекту

```bash
npm start
```

Якщо з'єднання успішне, ви побачите:

```
✓ MongoDB підключено успішно
  База даних: express-auth-db
  Host: cluster0-shard-00-00.xxxxx.mongodb.net
✓ Сервер запущено на http://localhost:3000
```

## 8. Перевірка підключення

### 8.1. Через браузер

Відкрийте `http://localhost:3000/users` - побачите порожній список користувачів з MongoDB

### 8.2. Через API

Зареєструйте користувача:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User"}'
```

Перевірте список користувачів:

```bash
curl http://localhost:3000/auth/users
```

### 8.3. Через MongoDB Atlas Dashboard

1. Перейдіть в **"Database"** → **"Browse Collections"**
2. Виберіть вашу базу даних (`express-auth-db`)
3. Побачите колекцію `users` з вашими даними

## 🔧 Вирішення проблем

### Помилка: "MongoNetworkError"
- Перевірте налаштування Network Access
- Додайте вашу IP-адресу або `0.0.0.0/0`

### Помилка: "Authentication failed"
- Перевірте правильність username та password у Connection String
- Пароль має бути URL-encoded (спеціальні символи замінені на %XX)

### Помилка: "connect ECONNREFUSED"
- Переконайтесь, що використовуєте правильний Connection String з Atlas
- Не використовуйте `localhost` для Atlas

## 📚 Корисні посилання

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/guide.html)
- [Connection String URI Format](https://www.mongodb.com/docs/manual/reference/connection-string/)

## 🔐 Безпека

**НІКОЛИ НЕ ЗАВАНТАЖУЙТЕ `.env` У GIT!**

Файл `.env` вже додано до `.gitignore`, але переконайтесь:

```bash
# Перевірте, чи є .env в .gitignore
cat .gitignore | grep .env
```

Для production:
- Використовуйте змінні оточення хостингу (Heroku, Vercel, AWS)
- Обмежте Network Access до конкретних IP
- Використовуйте окремі користувачі для різних додатків
- Регулярно змінюйте паролі

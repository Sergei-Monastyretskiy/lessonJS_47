# Express MVC Server з Passport.js Авторизацією та MongoDB Atlas

Сервер, побудований на Node.js та Express.js з використанням патерна MVC (Model-View-Controller) для управління користувачами та статтями, з повноцінною системою авторизації на основі Passport.js та інтеграцією MongoDB Atlas для зберігання даних.

## 📋 Зміст

- [Технології](#технології)
- [Структура проекту](#структура-проекту)
- [Встановлення](#встановлення)
- [Налаштування MongoDB Atlas](#налаштування-mongodb-atlas)
- [Запуск](#запуск)
- [API Маршрути авторизації](#api-маршрути-авторизації)
- [Перегляд даних з MongoDB](#перегляд-даних-з-mongodb)
- [Тестування](#тестування)
- [Детальна документація](#детальна-документація)
- [Реалізація згідно ТЗ](#реалізація-згідно-тз)


## 🛠 Технології

- **Node.js** — серверне середовище виконання JavaScript
- **Express.js** — мінімалістичний веб-фреймворк для Node.js
- **MongoDB Atlas** — хмарна база даних MongoDB
- **Mongoose** — ODM для роботи з MongoDB
- **Passport.js** — бібліотека для авторизації
- **Passport-Local** — стратегія локальної авторизації (email/password)
- **Express-Session** — middleware для роботи з сесіями
- **Bcrypt** — хешування паролів
- **Dotenv** — управління змінними оточення
- **MVC архітектура** — патерн проектування для організації коду
- **PUG** — шаблонізатор для сторінок користувачів
- **EJS** — шаблонізатор для сторінок статей

## 📁 Структура проекту

```
lessonJS_43/
├── server.js                # Точка входу
├── package.json             # Залежності проекту
├── .env                     # Змінні оточення (не в git)
├── .env.example             # Приклад налаштувань
├── test-api.js             # Автоматичні тести API
├── AUTH_README.md          # Детальна документація авторизації
├── MONGODB_SETUP.md        # Інструкції налаштування MongoDB Atlas
├── TESTING_EXAMPLES.md     # Приклади тестування
└── src/
    ├── app.js              # Конфігурація Express + Passport + Сесії
    ├── config/
    │   ├── database.js          # Підключення до MongoDB
    │   └── passport-config.js   # Конфігурація Passport стратегій
    ├── models/
    │   └── User.js              # Mongoose модель користувача
    ├── controllers/        # Контролери для обробки бізнес-логіки
    │   ├── authController.js    # Контролери авторизації
    │   ├── usersController.js   # Контролери користувачів (MongoDB)
    │   └── articlesController.js
    ├── middleware/
    │   └── auth.js         # Middleware для захисту маршрутів
    ├── routes/             # Визначення маршрутів
    │   ├── auth.js         # Маршрути авторизації
    │   ├── index.js
    │   ├── users.js        # Маршрути користувачів (відображення з MongoDB)
    │   └── articles.js
    ├── views/              # PUG і EJS шаблони
    └── public/             # Статичні файли
```

## 📦 Встановлення

1. Встановіть залежності:
```bash
npm install
```

2. Створіть файл `.env` на основі `.env.example`:
```bash
cp .env.example .env
```

3. Налаштуйте MongoDB Atlas (детальніше в розділі нижче)

## 🗄️ Налаштування MongoDB Atlas

### Швидкий старт:

1. Створіть безкоштовний акаунт на [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Створіть новий кластер (FREE tier M0)
3. Налаштуйте Network Access (додайте свою IP або `0.0.0.0/0` для тестування)
4. Створіть користувача бази даних
5. Отримайте Connection String
6. Вставте в файл `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/express-auth-db?retryWrites=true&w=majority
```

### Детальні інструкції:

Дивіться повний гайд з скриншотами: **[MONGODB_SETUP.md](MONGODB_SETUP.md)**

### Локальний MongoDB (альтернатива):

Якщо хочете використовувати локальний MongoDB:

```env
MONGODB_URI=mongodb://localhost:27017/express-auth-db
```

## 🚀 Запуск

### Звичайний запуск:
```bash
npm start
```

### Запуск у режимі розробки (з автоматичним перезапуском):
```bash
npm run dev
```

Сервер буде доступний за адресою: `http://localhost:3000`

При успішному підключенні до MongoDB ви побачите:
```
✓ MongoDB підключено успішно
  База даних: express-auth-db
  Host: cluster0-shard-00-00.xxxxx.mongodb.net
✓ Сервер запущено на http://localhost:3000
  Середовище: development
```

## 🔍 Перегляд даних з MongoDB

### На сторінках з шаблонами:

**GET** `http://localhost:3000/users` - Список всіх користувачів з MongoDB (PUG)

**GET** `http://localhost:3000/users/:id` - Деталі користувача з MongoDB (PUG)

### Через API:

**GET** `/auth/users` - JSON список користувачів

```bash
curl http://localhost:3000/auth/users
```

Приклад відповіді:
```json
{
  "success": true,
  "users": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-04-07T10:30:00.000Z",
      "lastLogin": "2024-04-07T11:00:00.000Z"
    }
  ],
  "count": 1
}
```

## 🧪 Тестування

Запустіть автоматичні тести API в новому терміналі:
```bash
node test-api.js
```

## 🔐 API Маршрути авторизації

| Метод | Маршрут | Опис | Захищений |
|-------|---------|------|-----------|
| POST | `/auth/register` | Реєстрація нового користувача | ❌ |
| POST | `/auth/login` | Вхід користувача | ❌ |
| POST | `/auth/logout` | Вихід користувача | ❌ |
| GET | `/auth/protected` | Захищений маршрут (лише для авторизованих) | ✅ |
| GET | `/auth/me` | Поточний користувач | ✅ |
| GET | `/auth/users` | Список користувачів | ❌ |

### Приклад використання

**Реєстрація:**
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123","name":"John Doe"}'
```

**Вхід:**
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123"}' \
  -c cookies.txt
```

**Доступ до захищеного маршруту:**
```bash
curl -X GET http://localhost:3000/auth/protected \
  -b cookies.txt
```

## 📚 Детальна документація

- **[AUTH_README.md](AUTH_README.md)** - Повна документація системи авторизації з детальними прикладами
- **[MONGODB_SETUP.md](MONGODB_SETUP.md)** - Покрокова інструкція налаштування MongoDB Atlas
- **[TESTING_EXAMPLES.md](TESTING_EXAMPLES.md)** - Приклади тестування для PowerShell та повний тестовий сценарій

## ✅ Реалізація згідно ТЗ

### Попередня реалізація (Passport.js):

#### 1. Технології
- ✅ Використання Node.js та Express.js

#### 2. Passport для авторизації
- ✅ Інтеграція бібліотеки Passport
- ✅ Конфігурація Local Strategy з email та паролем
- ✅ Маршрути для реєстрації (`/auth/register`)
- ✅ Маршрути для входу (`/auth/login`)
- ✅ Маршрути для виходу (`/auth/logout`)

#### 3. Зберігання сесій
- ✅ Налаштування Express Session
- ✅ Інтеграція express-session для тривалої авторизації
- ✅ Збереження ідентифікатора сесії у cookies
- ✅ Налаштування httpOnly для безпеки
- ✅ Налаштування secure (для HTTPS в production)

#### 4. Захищений маршрут
- ✅ Захищений маршрут `/auth/protected`
- ✅ Middleware Passport для перевірки сесії
- ✅ Перевірка валідності сесії перед доступом

### Поточна реалізація (MongoDB Atlas):

#### 1. Технології
- ✅ Використання Node.js, Express.js та MongoDB Atlas
- ✅ Інтеграція Mongoose ODM

#### 2. Підключення MongoDB Atlas
- ✅ Інтеграція MongoDB Atlas через офіційний Mongoose драйвер
- ✅ Налаштування з'єднання з базою даних у Atlas
- ✅ Конфігурація через змінні оточення (.env)
- ✅ Обробка помилок підключення
- ✅ Graceful shutdown при зупинці додатку

#### 3. Операція читання даних
- ✅ Створено маршрут `/users` для отримання даних з MongoDB
- ✅ Реалізовано логіку запиту даних з колекції `users`
- ✅ Передача даних на клієнтську сторону через PUG шаблони
- ✅ Відображення даних на HTML-сторінці з шаблонізатором
- ✅ Маршрут `/users/:id` для детального перегляду користувача
- ✅ JSON API endpoint `/auth/users` для програмного доступу

#### 4. Модель даних
- ✅ Створено Mongoose схему для користувачів
- ✅ Валідація даних на рівні моделі
- ✅ Методи для порівняння паролів
- ✅ Автоматичні timestamps (createdAt, updatedAt)
- ✅ Відстеження lastLogin

#### 5. Інтеграція з Passport
- ✅ Оновлено Passport стратегію для роботи з MongoDB
- ✅ Серіалізація/десеріалізація через MongoDB ID
- ✅ Всі операції авторизації тепер використовують MongoDB

## 🔧 Технічні деталі

**Passport.js:**
- Локальна стратегія з email/password
- Серіалізація та десеріалізація користувачів в сесію
- Інтеграція з Express Session

**Express Session:**
- Збереження в пам'яті (для production - Redis)
- Cookie параметри: `httpOnly: true`, `secure: false`, `maxAge: 24h`

**Bcrypt:**
- Хешування паролів (10 rounds)
- Безпечне порівняння при авторизації

**Middleware:**
```javascript
const { isAuthenticated } = require('./middleware/auth');

router.get('/protected', isAuthenticated, (req, res) => {
    // Доступ тільки для авторизованих користувачів
});
```

## ⚠️ Важливо для Production

1. Змініть секретний ключ сесії в `src/app.js`
2. Встановіть `cookie.secure: true` для HTTPS
3. Використовуйте базу даних замість масиву в пам'яті
4. Додайте Redis для зберігання сесій
5. Налаштуйте CORS та security headers

---

## 🔌 Інші API Маршрути

### Головний маршрут

#### `GET /`
Повертає привітальне повідомлення.

**Відповідь:**
```
Get root route
```

---


### Маршрути користувачів (PUG)

#### `GET /users`
Віддає сторінку зі списком користувачів, згенеровану через шаблонізатор **PUG**.

**Відповідь:**
Відображається HTML-сторінка зі списком користувачів (див. `src/views/users.pug`).

#### `GET /users/:userId`
Віддає сторінку з деталями користувача, згенеровану через шаблонізатор **PUG**.

**Параметри:**
- `userId` — унікальний ідентифікатор користувача

**Відповідь:**
Відображається HTML-сторінка з деталями користувача (див. `src/views/user-detail.pug`).

#### `POST /users`, `PUT /users/:userId`, `DELETE /users/:userId`
Повертають текстові відповіді для інтеграції та тестування (без шаблонів).

#### `PUT /users/:userId`
Оновити дані користувача за ID.

**Параметри:**
- `userId` - унікальний ідентифікатор користувача

**Приклад запиту:**
```
PUT /users/123
```

**Відповідь:**
```
Put user by Id route: 123
```

#### `DELETE /users/:userId`
Видалити користувача за ID.

**Параметри:**
- `userId` - унікальний ідентифікатор користувача

**Приклад запиту:**
```
DELETE /users/123
```

**Відповідь:**
```
Delete user by Id route: 123
```

---


### Маршрути статей (EJS)

#### `GET /articles`
Віддає сторінку зі списком статей, згенеровану через шаблонізатор **EJS**.

**Відповідь:**
Відображається HTML-сторінка зі списком статей (див. `src/views/articles.ejs`).

#### `GET /articles/:articleId`
Віддає сторінку з деталями статті, згенеровану через шаблонізатор **EJS**.

**Параметри:**
- `articleId` — унікальний ідентифікатор статті

**Відповідь:**
Відображається HTML-сторінка з деталями статті (див. `src/views/article-detail.ejs`).

#### `POST /articles`, `PUT /articles/:articleId`, `DELETE /articles/:articleId`
Повертають текстові відповіді для інтеграції та тестування (без шаблонів).

#### `PUT /articles/:articleId`
Оновити статтю за ID.

**Параметри:**
- `articleId` - унікальний ідентифікатор статті

**Приклад запиту:**
```
PUT /articles/456
```

**Відповідь:**
```
Put article by Id route: 456
```

#### `DELETE /articles/:articleId`
Видалити статтю за ID.

**Параметри:**
- `articleId` - унікальний ідентифікатор статті

**Приклад запиту:**
```
DELETE /articles/456
```

**Відповідь:**
```
Delete article by Id route: 456
```

## 📝 Опис функціональності


### MVC Архітектура та шаблонізатори

Проект організований за патерном MVC:

- **Model (Модель)**: У даній версії моделі відсутні, оскільки сервер працює без бази даних. При потребі можна додати модулі для роботи з базами даних.
- **View (Представлення)**: Для сторінок користувачів використовується PUG, для сторінок статей — EJS. Для інших маршрутів — текстові відповіді.
- **Controller (Контролер)**: Містить логіку обробки запитів:
  - `usersController.js` — обробляє запити, пов'язані з користувачами (PUG)
  - `articlesController.js` — обробляє запити, пов'язані зі статтями (EJS)

### Маршрутизація

Маршрути організовані модульно:
- `routes/index.js` - головний файл маршрутизації, який об'єднує всі маршруті
- `routes/users.js` - маршрути для роботи з користувачами
- `routes/articles.js` - маршрути для роботи зі статтями

### Конфігурація

- **Порт**: Сервер слухає на порту 3000 (можна змінити в [server.js](server.js))
- **Middleware**: 
  - `express.json()` - для обробки JSON запитів
  - `express.urlencoded()` - для обробки форм

## 🧪 Тестування маршрутів

Ви можете протестувати API за допомогою:

### cURL:
```bash
# Тест головного маршруту
curl http://localhost:3000/

# Тест отримання користувачів
curl http://localhost:3000/users

# Тест отримання користувача за ID
curl http://localhost:3000/users/123
```

### Postman або Insomnia:
Імпортуйте маршрути та тестуйте кожен endpoint окремо.


### Браузер:
- Відкрийте `http://localhost:3000/users` для перегляду списку користувачів (PUG)
- Відкрийте `http://localhost:3000/users/1` для перегляду деталей користувача (PUG)
- Відкрийте `http://localhost:3000/articles` для перегляду списку статей (EJS)
- Відкрийте `http://localhost:3000/articles/1` для перегляду деталей статті (EJS)


## 👨‍💻 Автор

Створено як навчальний проект для курсу JavaScript. ДЗ 62.1: Інтеграція шаблонізаторів PUG та EJS.

## 📄 Ліцензія

ISC

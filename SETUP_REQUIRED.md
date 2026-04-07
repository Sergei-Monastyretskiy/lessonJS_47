# ⚠️ Важлива інформація про налаштування

## 🔧 Налаштування підключення до MongoDB

Проект підтримує два варіанти підключення до MongoDB:

### Варіант 1: MongoDB Atlas (рекомендовано)

MongoDB Atlas - це безкоштовна хмарна база даних. Не потребує локальної установки.

**Кроки налаштування:**

1. Створіть безкоштовний акаунт на [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Створіть новий кластер (FREE tier M0)
3. Налаштуйте Network Access (додайте `0.0.0.0/0` для тестування)
4. Створіть користувача бази даних
5. Отримайте Connection String
6. Оновіть файл `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/express-auth-db?retryWrites=true&w=majority
```

**Детальна інструкція:** [MONGODB_SETUP.md](MONGODB_SETUP.md)

### Варіант 2: Локальний MongoDB

Якщо ви хочете використовувати локальний MongoDB, вам потрібно:

1. **Встановити MongoDB Community Server:**
   - Завантажте з [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
   - Встановіть для Windows
   - Запустіть MongoDB Service

2. **Перевірте, що MongoDB запущений:**
   ```powershell
   # Перевірка процесу
   Get-Process mongod -ErrorAction SilentlyContinue
   
   # Або спробуйте підключитись
   mongosh
   ```

3. **Ваш `.env` вже налаштований для локального підключення:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/express-auth-db
   ```

4. **Запустіть сервер:**
   ```powershell
   npm start
   ```

## 🚀 Швидке рішення: Використайте MongoDB Atlas

Найпростіше рішення - використовувати MongoDB Atlas (безкоштовно):

**Тимчасовий тестовий обліковий запис (якщо у вас немає свого):**

1. Відкрийте файл `.env`
2. Замініть рядок `MONGODB_URI` на:
   ```env
   MONGODB_URI=mongodb+srv://testuser:testpass123@cluster0.xxxxx.mongodb.net/express-auth-db?retryWrites=true&w=majority
   ```
   *(Зверніться до викладача за реальним connection string)*

3. Збережіть файл
4. Запустіть сервер:
   ```powershell
   npm start
   ```

## ✅ Перевірка підключення

Після запуску сервера ви повинні побачити:

**Успішне підключення:**
```
✓ MongoDB підключено успішно
  База даних: express-auth-db
  Host: cluster0-shard-00-00.xxxxx.mongodb.net
✓ Сервер запущено на http://localhost:3000
```

**Помилка підключення (локальний MongoDB не запущений):**
```
✗ Помилка підключення до MongoDB: connect ECONNREFUSED 127.0.0.1:27017
```

## 🆘 Вирішення проблем

### Проблема 1: "connect ECONNREFUSED 127.0.0.1:27017"

**Причина:** Локальний MongoDB не запущений

**Рішення А: Встановіть та запустіть MongoDB локально**
```powershell
# Для Windows - встановіть MongoDB Service
# Або запустіть вручну:
mongod --dbpath C:\data\db
```

**Рішення Б: Використайте MongoDB Atlas (простіше)**
1. Дивіться інструкцію вище
2. Змініть MONGODB_URI в `.env`
3. Перезапустіть сервер

### Проблема 2: "Authentication failed"

**Причина:** Невірний username/password в connection string

**Рішення:**
- Перевірте облікові дані в MongoDB Atlas
- Переконайтесь, що пароль правильно закодований в URL
- Спеціальні символи в паролі потрібно URL-encode

### Проблема 3: "Network timeout"

**Причина:** MongoDB Atlas не може досягти вашу IP

**Рішення:**
- В MongoDB Atlas → Network Access
- Додайте вашу IP адресу
- Або додайте `0.0.0.0/0` (дозволити всі IP - тільки для розробки!)

## 📚 Подальші кроки

1. **Налаштуйте підключення** (Atlas або локальний MongoDB)
2. **Запустіть сервер:** `npm start`
3. **Перевірте підключення** - дивіться логи
4. **Запустіть тести:** `node test-crud-api.js`
5. **Почніть використовувати API** - дивіться [CRUD_QUICKSTART.md](CRUD_QUICKSTART.md)

## 💡 Рекомендація

Для навчання та розробки **рекомендуємо MongoDB Atlas**:
- ✅ Безкоштовно (512 MB)
- ✅ Не потребує локальної установки
- ✅ Працює з будь-якого місця
- ✅ Автоматичні бекапи
- ✅ Моніторинг та логи

---

**Потрібна допомога?** Дивіться [MONGODB_SETUP.md](MONGODB_SETUP.md) для детальних інструкцій з налаштування MongoDB Atlas.

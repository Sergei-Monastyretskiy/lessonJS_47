# Тестування CRUD API

Цей документ містить детальні інструкції та приклади тестування CRUD API для MongoDB.

## 📋 Зміст

- [Автоматичне тестування](#автоматичне-тестування)
- [Ручне тестування в PowerShell](#ручне-тестування-в-powershell)
- [Тестування в Postman](#тестування-в-postman)
- [Помилки та їх вирішення](#помилки-та-їх-вирішення)

## 🤖 Автоматичне тестування

### Запуск тестового скрипту

Проект включає автоматичний тестовий скрипт, який перевіряє всі CRUD операції.

**Вимоги:**
- Node.js версії 18+ (для підтримки `fetch`)
- Запущений сервер на `http://localhost:3000`
- Підключення до MongoDB Atlas

**Запуск:**

```powershell
# Переконайтесь, що сервер запущений
npm start

# В новому терміналі запустіть тести
node test-crud-api.js
```

### Що тестує скрипт:

1. ✅ **insertOne** - Створення одного користувача
2. ✅ **insertMany** - Створення 3-х користувачів
3. ✅ **find** - Отримання користувачів з різними параметрами:
   - Без параметрів (за замовчуванням)
   - З projection (вибірка полів)
   - З сортуванням
   - З фільтром
4. ✅ **findOne** - Отримання одного користувача за ID
5. ✅ **updateOne** - Оновлення одного користувача
6. ✅ **updateMany** - Оновлення багатьох користувачів
7. ✅ **replaceOne** - Повна заміна користувача
8. ✅ **deleteOne** - Видалення одного користувача
9. ✅ **deleteMany** - Видалення багатьох користувачів

### Очікуваний результат:

```
============================================================
🚀 ПОЧАТОК ТЕСТУВАННЯ CRUD API
============================================================

📝 ТЕСТ: insertOne - Створення одного користувача
ℹ️  Відправка даних: {...}
✅ Користувач створений! ID: 507f1f77bcf86cd799439011

📝 ТЕСТ: insertMany - Створення багатьох користувачів
ℹ️  Відправка 3 користувачів
✅ Створено 3 користувачів

...

============================================================
📊 РЕЗУЛЬТАТИ ТЕСТУВАННЯ
============================================================
Всього тестів: 9
✅ Пройдено: 9
❌ Провалено: 0

Успішність: 100.00%

🎉 ВСІ ТЕСТИ ПРОЙДЕНІ УСПІШНО!
```

## 🖥️ Ручне тестування в PowerShell

### Повний CRUD цикл

Створіть файл `test-manual.ps1`:

```powershell
# Налаштування
$baseUrl = "http://localhost:3000/api/users"

# Функція для виводу результатів
function Show-Result {
    param($Response)
    Write-Host "`nВідповідь:" -ForegroundColor Green
    $Response | ConvertTo-Json -Depth 5
}

# 1. CREATE - insertOne
Write-Host "`n=== ТЕСТ 1: insertOne ===" -ForegroundColor Cyan
$newUser = @{
    email = "testuser@example.com"
    password = "password123"
    name = "Test User"
} | ConvertTo-Json

$result = Invoke-RestMethod -Uri "$baseUrl/insertOne" -Method Post -Body $newUser -ContentType "application/json"
$userId = $result.data._id
Show-Result $result
Write-Host "Збережений ID: $userId" -ForegroundColor Yellow

# 2. READ - findOne
Write-Host "`n=== ТЕСТ 2: findOne ===" -ForegroundColor Cyan
$result = Invoke-RestMethod -Uri "$baseUrl/$userId"
Show-Result $result

# 3. READ - find з параметрами
Write-Host "`n=== ТЕСТ 3: find (з projection) ===" -ForegroundColor Cyan
$result = Invoke-RestMethod -Uri "$baseUrl`?projection=email+name&limit=3"
Show-Result $result

# 4. UPDATE - updateOne
Write-Host "`n=== ТЕСТ 4: updateOne ===" -ForegroundColor Cyan
$update = @{
    name = "Updated User Name"
} | ConvertTo-Json

$result = Invoke-RestMethod -Uri "$baseUrl/updateOne/$userId" -Method Patch -Body $update -ContentType "application/json"
Show-Result $result

# 5. UPDATE - updateMany
Write-Host "`n=== ТЕСТ 5: updateMany ===" -ForegroundColor Cyan
$updateMany = @{
    filter = @{
        name = @{
            '$regex' = "Test"
            '$options' = "i"
        }
    }
    update = @{
        '$set' = @{
            status = "tested"
        }
    }
} | ConvertTo-Json -Depth 5

$result = Invoke-RestMethod -Uri "$baseUrl/updateMany" -Method Patch -Body $updateMany -ContentType "application/json"
Show-Result $result

# 6. CREATE - insertMany
Write-Host "`n=== ТЕСТ 6: insertMany ===" -ForegroundColor Cyan
$bulkUsers = @{
    users = @(
        @{ email = "bulk1@example.com"; password = "pass1"; name = "Bulk User 1" }
        @{ email = "bulk2@example.com"; password = "pass2"; name = "Bulk User 2" }
    )
} | ConvertTo-Json -Depth 3

$result = Invoke-RestMethod -Uri "$baseUrl/insertMany" -Method Post -Body $bulkUsers -ContentType "application/json"
Show-Result $result

# 7. UPDATE - replaceOne
Write-Host "`n=== ТЕСТ 7: replaceOne ===" -ForegroundColor Cyan
$replace = @{
    email = "replaced@example.com"
    password = "newpass"
    name = "Replaced User"
} | ConvertTo-Json

$result = Invoke-RestMethod -Uri "$baseUrl/replaceOne/$userId" -Method Put -Body $replace -ContentType "application/json"
Show-Result $result

# 8. DELETE - deleteMany
Write-Host "`n=== ТЕСТ 8: deleteMany ===" -ForegroundColor Cyan
$deleteMany = @{
    filter = @{
        name = @{
            '$regex' = "Bulk"
            '$options' = "i"
        }
    }
} | ConvertTo-Json -Depth 3

$result = Invoke-RestMethod -Uri "$baseUrl/deleteMany" -Method Delete -Body $deleteMany -ContentType "application/json"
Show-Result $result

# 9. DELETE - deleteOne
Write-Host "`n=== ТЕСТ 9: deleteOne ===" -ForegroundColor Cyan
$result = Invoke-RestMethod -Uri "$baseUrl/deleteOne/$userId" -Method Delete
Show-Result $result

Write-Host "`n=== ТЕСТУВАННЯ ЗАВЕРШЕНО ===" -ForegroundColor Green
```

**Запуск:**
```powershell
.\test-manual.ps1
```

### Швидкі тести окремих операцій

**Створення користувача:**
```powershell
$body = @{
    email = "quick@test.com"
    password = "pass123"
    name = "Quick Test"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/insertOne" `
    -Method Post -Body $body -ContentType "application/json"
```

**Отримання користувачів:**
```powershell
# Всі користувачі
Invoke-RestMethod -Uri "http://localhost:3000/api/users"

# З фільтром
$filter = '{"name":{"$regex":"Test","$options":"i"}}' | ConvertTo-Json
$encoded = [System.Web.HttpUtility]::UrlEncode($filter)
Invoke-RestMethod -Uri "http://localhost:3000/api/users?filter=$encoded"

# З projection
Invoke-RestMethod -Uri "http://localhost:3000/api/users?projection=email+name&limit=5"
```

**Оновлення користувача:**
```powershell
$userId = "ЗАМІНІТЬ_НА_РЕАЛЬНИЙ_ID"
$update = @{ name = "New Name" } | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/updateOne/$userId" `
    -Method Patch -Body $update -ContentType "application/json"
```

**Видалення користувача:**
```powershell
$userId = "ЗАМІНІТЬ_НА_РЕАЛЬНИЙ_ID"
Invoke-RestMethod -Uri "http://localhost:3000/api/users/deleteOne/$userId" `
    -Method Delete
```

## 📮 Тестування в Postman

### Налаштування колекції

1. Створіть нову колекцію "CRUD API Tests"
2. Додайте змінну середовища:
   - `baseUrl` = `http://localhost:3000/api/users`

### Приклади запитів:

#### 1. POST - insertOne
```
POST {{baseUrl}}/insertOne
Content-Type: application/json

{
  "email": "postman@example.com",
  "password": "pass123",
  "name": "Postman User"
}
```

#### 2. POST - insertMany
```
POST {{baseUrl}}/insertMany
Content-Type: application/json

{
  "users": [
    {
      "email": "user1@example.com",
      "password": "pass1",
      "name": "User 1"
    },
    {
      "email": "user2@example.com",
      "password": "pass2",
      "name": "User 2"
    }
  ]
}
```

#### 3. GET - find
```
GET {{baseUrl}}?limit=10&sort=name&projection=email name
```

#### 4. GET - findOne
```
GET {{baseUrl}}/507f1f77bcf86cd799439011
```

#### 5. PATCH - updateOne
```
PATCH {{baseUrl}}/updateOne/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "name": "Updated Name"
}
```

#### 6. PATCH - updateMany
```
PATCH {{baseUrl}}/updateMany
Content-Type: application/json

{
  "filter": {
    "name": {"$regex": "User", "$options": "i"}
  },
  "update": {
    "$set": {
      "status": "active"
    }
  }
}
```

#### 7. PUT - replaceOne
```
PUT {{baseUrl}}/replaceOne/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "email": "replaced@example.com",
  "password": "newpass",
  "name": "Replaced User"
}
```

#### 8. DELETE - deleteOne
```
DELETE {{baseUrl}}/deleteOne/507f1f77bcf86cd799439011
```

#### 9. DELETE - deleteMany
```
DELETE {{baseUrl}}/deleteMany
Content-Type: application/json

{
  "filter": {
    "name": {"$regex": "Test", "$options": "i"}
  }
}
```

### Тестові скрипти Postman

Додайте в вкладку "Tests" для автоматичної перевірки:

```javascript
// Для CREATE операцій
pm.test("Status code is 201", function () {
    pm.response.to.have.status(201);
});

pm.test("Response has success=true", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.success).to.be.true;
});

pm.test("Response has data", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.data).to.exist;
});

// Для READ операцій
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Для DELETE операцій
pm.test("Deletion was successful", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.success).to.be.true;
    pm.expect(jsonData.deletedCount || jsonData.data).to.exist;
});
```

## ❌ Помилки та їх вирішення

### Помилка: "Cannot connect to server"

**Причина:** Сервер не запущений

**Вирішення:**
```powershell
# Запустіть сервер
npm start
```

### Помилка: "MongoServerError: E11000 duplicate key error"

**Причина:** Email вже існує в базі даних

**Вирішення:**
```powershell
# Використайте унікальний email
$body = @{
    email = "unique_$(Get-Date -Format 'yyyyMMddHHmmss')@example.com"
    password = "pass123"
    name = "Test User"
} | ConvertTo-Json
```

### Помилка: "User validation failed: email: Path `email` is required"

**Причина:** Не вказаний обов'язковий параметр

**Вирішення:**
Перевірте, що всі обов'язкові поля присутні:
- `email` (обов'язковий)
- `password` (обов'язковий)
- `name` (необов'язковий)

### Помилка: "Cast to ObjectId failed"

**Причина:** Невірний формат ID

**Вирішення:**
Використовуйте правильний MongoDB ObjectId (24 символи hex):
```powershell
# Правильно
$userId = "507f1f77bcf86cd799439011"

# Неправильно
$userId = "123" # Занадто короткий
```

### Помилка: "Cannot update password directly"

**Причина:** Спроба оновити пароль через updateOne/updateMany

**Вирішення:**
Використайте replaceOne або створіть окремий endpoint для зміни пароля:
```powershell
# Замість updateOne для зміни пароля
# Використайте replaceOne
$replace = @{
    email = "user@example.com"
    password = "newpassword"
    name = "User Name"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/replaceOne/$userId" `
    -Method Put -Body $replace -ContentType "application/json"
```

## 📊 Моніторинг та логування

### Перевірка підключення до MongoDB

```powershell
# Перевірте логи сервера при старті
npm start

# Має з'явитись:
# ✓ MongoDB підключено успішно
```

### Перегляд створених користувачів

```powershell
# Через API
Invoke-RestMethod -Uri "http://localhost:3000/api/users?limit=100"

# Через MongoDB Compass
# Підключіться до вашого Atlas кластеру
# Database: express-auth-db
# Collection: users
```

## 🎯 Чек-лист тестування

Використайте цей чек-лист для повного тестування API:

- [ ] Сервер запущений і відповідає
- [ ] MongoDB підключений
- [ ] CREATE: insertOne працює
- [ ] CREATE: insertMany працює з масивом
- [ ] READ: find повертає всіх користувачів
- [ ] READ: find працює з projection
- [ ] READ: find працює з сортуванням
- [ ] READ: find працює з фільтром
- [ ] READ: find працює з пагінацією (limit/skip)
- [ ] READ: findOne знаходить користувача за ID
- [ ] UPDATE: updateOne оновлює поля
- [ ] UPDATE: updateMany оновлює за фільтром
- [ ] UPDATE: replaceOne повністю замінює документ
- [ ] DELETE: deleteOne видаляє за ID
- [ ] DELETE: deleteMany видаляє за фільтром
- [ ] Паролі хешуються при створенні
- [ ] Паролі не повертаються в API відповідях
- [ ] Email конвертується в нижній регістр
- [ ] Дублікати email блокуються
- [ ] Помилки повертають правильні HTTP коди

---

**Примітка:** Всі тести створюють реальні дані в MongoDB. Після тестування рекомендується очистити тестові дані.

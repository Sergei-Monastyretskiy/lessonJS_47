# CRUD API Documentation - MongoDB Operations

## 📋 Зміст
- [Огляд](#огляд)
- [Base URL](#base-url)
- [CREATE Operations](#create-operations)
- [READ Operations](#read-operations)
- [UPDATE Operations](#update-operations)
- [DELETE Operations](#delete-operations)
- [Приклади використання](#приклади-використання)

## Огляд

API надає повний набір CRUD операцій для роботи з користувачами в MongoDB Atlas. Всі операції відповідають стандартним методам MongoDB.

## Base URL

```
http://localhost:3000/api/users
```

---

## CREATE Operations

### 1. insertOne - Створення одного користувача

**Endpoint:** `POST /api/users/insertOne`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Користувач успішно створений",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-04-07T10:30:00.000Z"
  }
}
```

**PowerShell Example:**
```powershell
$body = @{
    email = "user@example.com"
    password = "password123"
    name = "John Doe"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/insertOne" `
    -Method Post `
    -Body $body `
    -ContentType "application/json"
```

**Curl Example:**
```bash
curl -X POST http://localhost:3000/api/users/insertOne \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","name":"John Doe"}'
```

---

### 2. insertMany - Створення багатьох користувачів

**Endpoint:** `POST /api/users/insertMany`

**Request Body:**
```json
{
  "users": [
    {
      "email": "user1@example.com",
      "password": "password123",
      "name": "User One"
    },
    {
      "email": "user2@example.com",
      "password": "password456",
      "name": "User Two"
    },
    {
      "email": "user3@example.com",
      "password": "password789",
      "name": "User Three"
    }
  ]
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Успішно створено 3 користувачів",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "email": "user1@example.com",
      "name": "User One",
      "createdAt": "2024-04-07T10:30:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439012",
      "email": "user2@example.com",
      "name": "User Two",
      "createdAt": "2024-04-07T10:30:01.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439013",
      "email": "user3@example.com",
      "name": "User Three",
      "createdAt": "2024-04-07T10:30:02.000Z"
    }
  ],
  "count": 3
}
```

**PowerShell Example:**
```powershell
$body = @{
    users = @(
        @{ email = "user1@example.com"; password = "pass123"; name = "User One" }
        @{ email = "user2@example.com"; password = "pass456"; name = "User Two" }
        @{ email = "user3@example.com"; password = "pass789"; name = "User Three" }
    )
} | ConvertTo-Json -Depth 3

Invoke-RestMethod -Uri "http://localhost:3000/api/users/insertMany" `
    -Method Post `
    -Body $body `
    -ContentType "application/json"
```

---

## READ Operations

### 3. find - Отримання користувачів з фільтрацією

**Endpoint:** `GET /api/users`

**Query Parameters:**
- `filter` (string, JSON) - Фільтр MongoDB (за замовчуванням `{}`)
- `projection` (string) - Поля для вибірки (за замовчуванням всі без password)
- `sort` (string) - Сортування (за замовчуванням `-createdAt`)
- `limit` (number) - Кількість документів (за замовчуванням 10)
- `skip` (number) - Пропустити документи (за замовчуванням 0)

**Examples:**

**1. Отримати всіх користувачів (за замовчуванням):**
```
GET /api/users
```

**2. З фільтром по імені:**
```
GET /api/users?filter={"name":"John Doe"}
```

**3. З projection (тільки email та name):**
```
GET /api/users?projection=email name
```

**4. З сортуванням по імені:**
```
GET /api/users?sort=name
```

**5. З пагінацією:**
```
GET /api/users?limit=5&skip=10
```

**6. Комбінований запит:**
```
GET /api/users?filter={"name":{"$regex":"John","$options":"i"}}&projection=email name&sort=name&limit=5
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "2024-04-07T10:30:00.000Z",
      "updatedAt": "2024-04-07T10:30:00.000Z"
    }
  ],
  "count": 1,
  "total": 10,
  "page": 1,
  "pages": 1
}
```

**PowerShell Example:**
```powershell
# Простий запит
Invoke-RestMethod -Uri "http://localhost:3000/api/users"

# З фільтром
$filter = '{"name":"John Doe"}' | ConvertTo-Json
$encodedFilter = [System.Web.HttpUtility]::UrlEncode($filter)
Invoke-RestMethod -Uri "http://localhost:3000/api/users?filter=$encodedFilter"

# З projection та лімітом
Invoke-RestMethod -Uri "http://localhost:3000/api/users?projection=email+name&limit=5"
```

---

### 4. findOne - Отримання одного користувача

**Endpoint:** `GET /api/users/:id`

**Query Parameters:**
- `projection` (string) - Поля для вибірки

**Example:**
```
GET /api/users/507f1f77bcf86cd799439011
GET /api/users/507f1f77bcf86cd799439011?projection=email name
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-04-07T10:30:00.000Z",
    "updatedAt": "2024-04-07T10:30:00.000Z",
    "lastLogin": "2024-04-07T11:00:00.000Z"
  }
}
```

**PowerShell Example:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/users/507f1f77bcf86cd799439011"
```

---

## UPDATE Operations

### 5. updateOne - Оновлення одного документа

**Endpoint:** `PATCH /api/users/updateOne/:id`

**Request Body:**
```json
{
  "name": "Jane Doe Updated",
  "email": "newemail@example.com"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Користувач успішно оновлений",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "newemail@example.com",
    "name": "Jane Doe Updated",
    "createdAt": "2024-04-07T10:30:00.000Z",
    "updatedAt": "2024-04-07T12:00:00.000Z"
  }
}
```

**PowerShell Example:**
```powershell
$body = @{
    name = "Jane Doe Updated"
    email = "newemail@example.com"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/updateOne/507f1f77bcf86cd799439011" `
    -Method Patch `
    -Body $body `
    -ContentType "application/json"
```

**Curl Example:**
```bash
curl -X PATCH http://localhost:3000/api/users/updateOne/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe Updated","email":"newemail@example.com"}'
```

---

### 6. updateMany - Оновлення багатьох документів

**Endpoint:** `PATCH /api/users/updateMany`

**Request Body:**
```json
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

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Користувачі успішно оновлені",
  "matchedCount": 5,
  "modifiedCount": 5
}
```

**PowerShell Example:**
```powershell
$body = @{
    filter = @{
        name = @{
            '$regex' = "User"
            '$options' = "i"
        }
    }
    update = @{
        '$set' = @{
            status = "active"
        }
    }
} | ConvertTo-Json -Depth 5

Invoke-RestMethod -Uri "http://localhost:3000/api/users/updateMany" `
    -Method Patch `
    -Body $body `
    -ContentType "application/json"
```

---

### 7. replaceOne - Заміна одного документа

**Endpoint:** `PUT /api/users/replaceOne/:id`

**Request Body:**
```json
{
  "email": "replaced@example.com",
  "password": "newpassword123",
  "name": "Replaced User"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Користувач успішно замінений",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "replaced@example.com",
    "name": "Replaced User",
    "createdAt": "2024-04-07T10:30:00.000Z",
    "updatedAt": "2024-04-07T13:00:00.000Z"
  }
}
```

**PowerShell Example:**
```powershell
$body = @{
    email = "replaced@example.com"
    password = "newpassword123"
    name = "Replaced User"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/users/replaceOne/507f1f77bcf86cd799439011" `
    -Method Put `
    -Body $body `
    -ContentType "application/json"
```

---

## DELETE Operations

### 8. deleteOne - Видалення одного користувача

**Endpoint:** `DELETE /api/users/deleteOne/:id`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Користувач успішно видалений",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "name": "John Doe",
    "createdAt": "2024-04-07T10:30:00.000Z"
  }
}
```

**PowerShell Example:**
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/users/deleteOne/507f1f77bcf86cd799439011" `
    -Method Delete
```

**Curl Example:**
```bash
curl -X DELETE http://localhost:3000/api/users/deleteOne/507f1f77bcf86cd799439011
```

---

### 9. deleteMany - Видалення багатьох користувачів

**Endpoint:** `DELETE /api/users/deleteMany`

**Request Body:**
```json
{
  "filter": {
    "name": {"$regex": "Test", "$options": "i"}
  }
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Користувачі успішно видалені",
  "deletedCount": 3
}
```

**PowerShell Example:**
```powershell
$body = @{
    filter = @{
        name = @{
            '$regex' = "Test"
            '$options' = "i"
        }
    }
} | ConvertTo-Json -Depth 3

Invoke-RestMethod -Uri "http://localhost:3000/api/users/deleteMany" `
    -Method Delete `
    -Body $body `
    -ContentType "application/json"
```

---

## Приклади використання

### Повний CRUD цикл

```powershell
# 1. Створення користувача
$newUser = @{
    email = "testuser@example.com"
    password = "test123"
    name = "Test User"
} | ConvertTo-Json

$created = Invoke-RestMethod -Uri "http://localhost:3000/api/users/insertOne" `
    -Method Post -Body $newUser -ContentType "application/json"

$userId = $created.data._id
Write-Host "Created user ID: $userId"

# 2. Читання користувача
$user = Invoke-RestMethod -Uri "http://localhost:3000/api/users/$userId"
Write-Host "User email: $($user.data.email)"

# 3. Оновлення користувача
$update = @{ name = "Updated Test User" } | ConvertTo-Json
$updated = Invoke-RestMethod -Uri "http://localhost:3000/api/users/updateOne/$userId" `
    -Method Patch -Body $update -ContentType "application/json"
Write-Host "Updated name: $($updated.data.name)"

# 4. Видалення користувача
$deleted = Invoke-RestMethod -Uri "http://localhost:3000/api/users/deleteOne/$userId" `
    -Method Delete
Write-Host "Deleted: $($deleted.message)"
```

### Робота з багатьма документами

```powershell
# Створення кількох тестових користувачів
$users = @{
    users = @(
        @{ email = "test1@example.com"; password = "pass1"; name = "Test User 1" }
        @{ email = "test2@example.com"; password = "pass2"; name = "Test User 2" }
        @{ email = "test3@example.com"; password = "pass3"; name = "Test User 3" }
    )
} | ConvertTo-Json -Depth 3

Invoke-RestMethod -Uri "http://localhost:3000/api/users/insertMany" `
    -Method Post -Body $users -ContentType "application/json"

# Оновлення всіх тестових користувачів
$updateMany = @{
    filter = @{ name = @{ '$regex' = "Test User"; '$options' = "i" } }
    update = @{ '$set' = @{ status = "test" } }
} | ConvertTo-Json -Depth 5

Invoke-RestMethod -Uri "http://localhost:3000/api/users/updateMany" `
    -Method Patch -Body $updateMany -ContentType "application/json"

# Видалення всіх тестових користувачів
$deleteMany = @{
    filter = @{ name = @{ '$regex' = "Test User"; '$options' = "i" } }
} | ConvertTo-Json -Depth 3

Invoke-RestMethod -Uri "http://localhost:3000/api/users/deleteMany" `
    -Method Delete -Body $deleteMany -ContentType "application/json"
```

## Коди помилок

| Код | Значення | Опис |
|-----|----------|------|
| 200 | OK | Успішна операція |
| 201 | Created | Ресурс створено |
| 400 | Bad Request | Невірні вхідні дані |
| 404 | Not Found | Ресурс не знайдено |
| 500 | Internal Server Error | Помилка сервера |

## Примітки

- Всі паролі автоматично хешуються перед збереженням
- Паролі ніколи не повертаються в API відповідях
- Email автоматично конвертується в нижній регістр
- Всі дати зберігаються в форматі ISO 8601
- Для production рекомендується додати авторизацію до всіх маршрутів

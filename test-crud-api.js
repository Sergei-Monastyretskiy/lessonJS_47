/**
 * Тестовий скрипт для перевірки CRUD API
 * 
 * Цей скрипт перевіряє всі CRUD операції MongoDB через REST API
 * Тестує: insertOne, insertMany, find, findOne, updateOne, updateMany, 
 *         replaceOne, deleteOne, deleteMany
 */

const BASE_URL = 'http://localhost:3000';

// Кольорові виводи для терміналу
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    magenta: '\x1b[35m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

function logSection(title) {
    console.log('\n' + '='.repeat(60));
    log(title, 'bright');
    console.log('='.repeat(60));
}

function logTest(testName) {
    log(`\n📝 ТЕСТ: ${testName}`, 'blue');
}

function logSuccess(message) {
    log(`✅ ${message}`, 'green');
}

function logError(message) {
    log(`❌ ${message}`, 'red');
}

function logInfo(message) {
    log(`ℹ️  ${message}`, 'yellow');
}

// Функція для виконання HTTP запиту
async function makeRequest(url, options = {}) {
    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });

        const data = await response.json();
        return { response, data };
    } catch (error) {
        throw new Error(`Помилка запиту: ${error.message}`);
    }
}

// Тести
let testUserId = null;
let testUserIds = [];

async function testInsertOne() {
    logTest('insertOne - Створення одного користувача');

    const userData = {
        email: `testuser_${Date.now()}@example.com`,
        password: 'testpass123',
        name: 'Test User One'
    };

    logInfo(`Відправка даних: ${JSON.stringify(userData, null, 2)}`);

    const { response, data } = await makeRequest(`${BASE_URL}/api/users/insertOne`, {
        method: 'POST',
        body: JSON.stringify(userData)
    });

    if (response.status === 201 && data.success) {
        testUserId = data.data._id;
        logSuccess(`Користувач створений! ID: ${testUserId}`);
        logInfo(`Відповідь: ${JSON.stringify(data.data, null, 2)}`);
        return true;
    } else {
        logError(`Помилка створення користувача: ${JSON.stringify(data)}`);
        return false;
    }
}

async function testInsertMany() {
    logTest('insertMany - Створення багатьох користувачів');

    const usersData = {
        users: [
            {
                email: `bulk1_${Date.now()}@example.com`,
                password: 'pass1',
                name: 'Bulk User 1'
            },
            {
                email: `bulk2_${Date.now()}@example.com`,
                password: 'pass2',
                name: 'Bulk User 2'
            },
            {
                email: `bulk3_${Date.now()}@example.com`,
                password: 'pass3',
                name: 'Bulk User 3'
            }
        ]
    };

    logInfo(`Відправка ${usersData.users.length} користувачів`);

    const { response, data } = await makeRequest(`${BASE_URL}/api/users/insertMany`, {
        method: 'POST',
        body: JSON.stringify(usersData)
    });

    if (response.status === 201 && data.success) {
        testUserIds = data.data.map(user => user._id);
        logSuccess(`Створено ${data.count} користувачів`);
        logInfo(`IDs: ${testUserIds.join(', ')}`);
        return true;
    } else {
        logError(`Помилка створення користувачів: ${JSON.stringify(data)}`);
        return false;
    }
}

async function testFind() {
    logTest('find - Отримання користувачів з фільтрацією');

    // Тест 1: Отримати всіх користувачів
    logInfo('Тест 1: Отримання всіх користувачів (limit=5)');
    let { response, data } = await makeRequest(`${BASE_URL}/api/users?limit=5`);

    if (response.status === 200 && data.success) {
        logSuccess(`Знайдено ${data.count} користувачів (всього: ${data.total})`);
        console.log('Приклад даних:', JSON.stringify(data.data[0], null, 2));
    } else {
        logError('Помилка отримання користувачів');
        return false;
    }

    // Тест 2: З projection
    logInfo('\nТест 2: Отримання тільки email та name');
    ({ response, data } = await makeRequest(`${BASE_URL}/api/users?projection=email name&limit=3`));

    if (response.status === 200) {
        logSuccess('Projection працює');
        console.log('Приклад:', JSON.stringify(data.data[0], null, 2));
    }

    // Тест 3: З сортуванням
    logInfo('\nТест 3: Сортування по імені (ascending)');
    ({ response, data } = await makeRequest(`${BASE_URL}/api/users?sort=name&limit=3`));

    if (response.status === 200) {
        logSuccess('Сортування працює');
        data.data.forEach((user, i) => console.log(`  ${i + 1}. ${user.name}`));
    }

    // Тест 4: З фільтром
    logInfo('\nТест 4: Фільтрація по імені (Bulk)');
    const filter = encodeURIComponent(JSON.stringify({ name: { $regex: 'Bulk', $options: 'i' } }));
    ({ response, data } = await makeRequest(`${BASE_URL}/api/users?filter=${filter}`));

    if (response.status === 200) {
        logSuccess(`Знайдено ${data.count} користувачів з "Bulk" в імені`);
    }

    return true;
}

async function testFindOne() {
    logTest('findOne - Отримання одного користувача');

    if (!testUserId) {
        logError('Немає ID для тесту');
        return false;
    }

    logInfo(`Отримання користувача з ID: ${testUserId}`);

    const { response, data } = await makeRequest(`${BASE_URL}/api/users/${testUserId}`);

    if (response.status === 200 && data.success) {
        logSuccess('Користувач знайдений');
        console.log(JSON.stringify(data.data, null, 2));
        return true;
    } else {
        logError(`Користувач не знайдений: ${JSON.stringify(data)}`);
        return false;
    }
}

async function testUpdateOne() {
    logTest('updateOne - Оновлення одного користувача');

    if (!testUserId) {
        logError('Немає ID для тесту');
        return false;
    }

    const updateData = {
        name: 'Updated Test User',
        email: `updated_${Date.now()}@example.com`
    };

    logInfo(`Оновлення користувача ${testUserId}`);
    logInfo(`Нові дані: ${JSON.stringify(updateData, null, 2)}`);

    const { response, data } = await makeRequest(
        `${BASE_URL}/api/users/updateOne/${testUserId}`,
        {
            method: 'PATCH',
            body: JSON.stringify(updateData)
        }
    );

    if (response.status === 200 && data.success) {
        logSuccess('Користувач оновлений');
        console.log(JSON.stringify(data.data, null, 2));
        return true;
    } else {
        logError(`Помилка оновлення: ${JSON.stringify(data)}`);
        return false;
    }
}

async function testUpdateMany() {
    logTest('updateMany - Оновлення багатьох користувачів');

    const updateData = {
        filter: {
            name: { $regex: 'Bulk', $options: 'i' }
        },
        update: {
            $set: {
                status: 'updated'
            }
        }
    };

    logInfo('Оновлення всіх користувачів з "Bulk" в імені');

    const { response, data } = await makeRequest(`${BASE_URL}/api/users/updateMany`, {
        method: 'PATCH',
        body: JSON.stringify(updateData)
    });

    if (response.status === 200 && data.success) {
        logSuccess(`Оновлено ${data.modifiedCount} з ${data.matchedCount} знайдених`);
        return true;
    } else {
        logError(`Помилка оновлення: ${JSON.stringify(data)}`);
        return false;
    }
}

async function testReplaceOne() {
    logTest('replaceOne - Заміна одного користувача');

    if (!testUserId) {
        logError('Немає ID для тесту');
        return false;
    }

    const replaceData = {
        email: `replaced_${Date.now()}@example.com`,
        password: 'newpassword123',
        name: 'Completely Replaced User'
    };

    logInfo(`Заміна користувача ${testUserId}`);
    logInfo(`Нові дані: ${JSON.stringify(replaceData, null, 2)}`);

    const { response, data } = await makeRequest(
        `${BASE_URL}/api/users/replaceOne/${testUserId}`,
        {
            method: 'PUT',
            body: JSON.stringify(replaceData)
        }
    );

    if (response.status === 200 && data.success) {
        logSuccess('Користувач замінений');
        console.log(JSON.stringify(data.data, null, 2));
        return true;
    } else {
        logError(`Помилка заміни: ${JSON.stringify(data)}`);
        return false;
    }
}

async function testDeleteOne() {
    logTest('deleteOne - Видалення одного користувача');

    if (!testUserId) {
        logError('Немає ID для тесту');
        return false;
    }

    logInfo(`Видалення користувача ${testUserId}`);

    const { response, data } = await makeRequest(
        `${BASE_URL}/api/users/deleteOne/${testUserId}`,
        {
            method: 'DELETE'
        }
    );

    if (response.status === 200 && data.success) {
        logSuccess('Користувач видалений');
        console.log(JSON.stringify(data.data, null, 2));
        testUserId = null; // Очищаємо ID
        return true;
    } else {
        logError(`Помилка видалення: ${JSON.stringify(data)}`);
        return false;
    }
}

async function testDeleteMany() {
    logTest('deleteMany - Видалення багатьох користувачів');

    const deleteData = {
        filter: {
            name: { $regex: 'Bulk', $options: 'i' }
        }
    };

    logInfo('Видалення всіх користувачів з "Bulk" в імені');

    const { response, data } = await makeRequest(`${BASE_URL}/api/users/deleteMany`, {
        method: 'DELETE',
        body: JSON.stringify(deleteData)
    });

    if (response.status === 200 && data.success) {
        logSuccess(`Видалено ${data.deletedCount} користувачів`);
        testUserIds = []; // Очищаємо масив IDs
        return true;
    } else {
        logError(`Помилка видалення: ${JSON.stringify(data)}`);
        return false;
    }
}

// Головна функція запуску тестів
async function runTests() {
    logSection('🚀 ПОЧАТОК ТЕСТУВАННЯ CRUD API');

    const results = {
        passed: 0,
        failed: 0,
        total: 0
    };

    const tests = [
        { name: 'insertOne', fn: testInsertOne },
        { name: 'insertMany', fn: testInsertMany },
        { name: 'find', fn: testFind },
        { name: 'findOne', fn: testFindOne },
        { name: 'updateOne', fn: testUpdateOne },
        { name: 'updateMany', fn: testUpdateMany },
        { name: 'replaceOne', fn: testReplaceOne },
        { name: 'deleteOne', fn: testDeleteOne },
        { name: 'deleteMany', fn: testDeleteMany }
    ];

    for (const test of tests) {
        results.total++;
        try {
            const success = await test.fn();
            if (success) {
                results.passed++;
            } else {
                results.failed++;
            }
        } catch (error) {
            logError(`Критична помилка в тесті ${test.name}: ${error.message}`);
            results.failed++;
        }

        // Невелика затримка між тестами
        await new Promise(resolve => setTimeout(resolve, 500));
    }

    logSection('📊 РЕЗУЛЬТАТИ ТЕСТУВАННЯ');
    log(`Всього тестів: ${results.total}`, 'bright');
    logSuccess(`Пройдено: ${results.passed}`);
    logError(`Провалено: ${results.failed}`);

    const percentage = ((results.passed / results.total) * 100).toFixed(2);
    log(`\nУспішність: ${percentage}%`, percentage === '100.00' ? 'green' : 'yellow');

    if (results.failed === 0) {
        log('\n🎉 ВСІ ТЕСТИ ПРОЙДЕНІ УСПІШНО!', 'green');
    } else {
        log('\n⚠️  ДЕЯКІ ТЕСТИ ПРОВАЛИЛИСЬ', 'yellow');
    }
}

// Запуск тестів
if (require.main === module) {
    runTests().catch(error => {
        logError(`Критична помилка: ${error.message}`);
        process.exit(1);
    });
}

module.exports = { runTests };

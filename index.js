const { program } = require('commander');
const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

// --- Налаштування аргументів командного рядка (Commander.js) ---
program
  .requiredOption('-h, --host <host>', 'адреса сервера')
  .requiredOption('-p, --port <port>', 'порт сервера')
  .requiredOption('-c, --cache <path>', 'шлях до директорії з кешем');

program.parse();
const options = program.opts();

/**
 * Функція для перевірки наявності директорії кешу.
 * Якщо її немає — створюємо.
 */
async function ensureCacheDir() {
  try {
    await fs.access(options.cache);
  } catch (error) {
    // Якщо доступу немає (директорія не існує), створюємо її
    await fs.mkdir(options.cache, { recursive: true });
    console.log(`Директорію кешу створено за шляхом: ${options.cache}`);
  }
}

// --- Створення HTTP сервера ---
const server = http.createServer((req, res) => {
  // На даному етапі просто відповідаємо, що сервер працює
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Проксі-сервер запущено. Очікуйте реалізацію Частини 2.');
});

// --- Запуск логіки ---
async function start() {
  try {
    // Спочатку перевіряємо папку кешу
    await ensureCacheDir();

    // Потім запускаємо сервер на вказаних параметрах
    server.listen(options.port, options.host, () => {
      console.log(`Сервер працює за адресою http://${options.host}:${options.port}`);
      console.log(`Папка кешу: ${path.resolve(options.cache)}`);
    });
  } catch (err) {
    console.error('Помилка при запуску сервера:', err.message);
    process.exit(1);
  }
}

start();
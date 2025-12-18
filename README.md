# Express MVC Server with Middleware

Учебный сервер на **Node.js + Express**, выполненный согласно техническому заданию.

---

## ✨ Реализовано

- Архитектура **MVC**
- Middleware:
  - логирование запросов (morgan + custom logger)
  - базовая аутентификация (проверка заголовка `Authorization`)
  - валидация данных пользователя
  - проверка прав для статей (заголовок `x-role: admin`)
  - глобальный обработчик ошибок
- Маршруты:
  - `/` — главная страница
  - `/api/users` — CRUD пользователей
  - `/api/articles` — CRUD статей
- Подключена **Swagger документация**

  - http://localhost:3000/docs

- Сервер работает на **порту 3000**
- Все ответы сервера — **text/plain**
- Данные хранятся в памяти (без базы данных)

---

## 📁 Структура проекта

```bash
project/
│
├── server.js                 # основной сервер + Swagger UI (/docs)
├── swagger.js                # загрузчик swagger.yaml
├── swagger.yaml              # документация API (OpenAPI 3.0)
├── package.json
│
├── controllers/
│   ├── indexController.js
│   ├── userController.js
│   └── articleController.js
│
├── middlewares/
│   ├── logger.js             # логирование запросов
│   ├── customLogger.js       # кастомные текстовые логи
│   ├── auth.js               # проверка Authorization
│   ├── validateUser.js       # валидация username/password
│   ├── articleAccess.js      # проверка роли admin
│   └── errorHandler.js       # глобальный обработчик ошибок
│
├── models/
│   ├── User.js               # данные пользователей в памяти
│   └── Article.js            # данные статей в памяти
│
└── routes/
  ├── indexRoutes.js        # маршрут /
  ├── userRoutes.js         # CRUD для пользователей
  └── articleRoutes.js      # CRUD для статей
```

🚀 Установка и запуск

```bash
npm install
npm start
```

[Сервер запустится по адресу:](http://localhost:3000)

[Swagger UI:](http://localhost:3000/docs)

🔐 Требуемые заголовки
Все запросы к /api/users требуют заголовок:

```bash
Authorization: test
```

Все запросы к /api/articles требуют:

```bash
Authorization: test
x-role: admin
```

Если заголовки отсутствуют — сервер вернёт:

```bash
401 Unauthorized — нет Authorization
403 Forbidden — нет x-role или роль не admin
```

## 🛠 Используемые технологии

- **Node.js** — серверная платформа
- **Express.js** — основной фреймворк
- **Morgan** — логирование HTTP-запросов
- **Swagger UI + OpenAPI 3.0** — документация API
- **express-session** — работа с сессиями
- **Собственные middleware**:
  - логирование действий пользователя
  - аутентификация (`Authorization`)
  - проверка прав доступа (`x-role: admin`)
  - валидация данных пользователя
  - глобальный обработчик ошибок

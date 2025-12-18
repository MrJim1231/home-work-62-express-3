# Express MVC Server with Middleware, PUG & EJS

Учебный сервер на **Node.js + Express**, выполненный согласно техническому заданию.

---

## ✨ Реализовано

- Архитектура **MVC**
- Middleware:
  - логирование запросов (`morgan`)
  - базовая аутентификация (заголовок `Authorization`)
  - валидация данных пользователя (`joi`)
  - проверка прав для статей (`x-role: admin`)
  - глобальный обработчик ошибок (`errorHandler`)
- CRUD API:
  - `/api/users` — работа с пользователями
  - `/api/articles` — работа со статьями
- HTML-интерфейс:
  - `/` — главная страница (выбор разделов)
  - `/users` — список пользователей (через **PUG**)
  - `/users/:userId` — детальная страница пользователя (**PUG**)
  - `/articles` — список статей (через **EJS**)
  - `/articles/:articleId` — страница статьи (**EJS**)
- Статическая папка `/public` — стили
- Подключена **Swagger документация** по адресу:  
  👉 http://localhost:3000/docs

---

## 🖼️ Интерфейс

- Используется `PUG` для рендеринга HTML-страниц пользователей
- Используется `EJS` для рендеринга HTML-страниц статей
- Страницы подключены через `res.render(...)` и возвращают красивую вёрстку со стилями (`styles.css`)

---

## 🚀 Установка и запуск

```bash
npm install
npm start
```

После запуска:
Сервер: http://localhost:3000
Swagger: http://localhost:3000/docs

```bash
project/
│
├── server.js                 # основной сервер
├── swagger.js                # Swagger загрузка
├── swagger.yaml              # OpenAPI 3.0 описание
├── package.json
│
├── controllers/              # бизнес-логика
│   ├── userController.js
│   └── articleController.js
│
├── middlewares/              # мидлвары
│   ├── auth.js
│   ├── logger.js
│   ├── validateUser.js
│   ├── articleAccess.js
│   └── errorHandler.js
│
├── models/                   # «имитация» базы данных
│   ├── User.js
│   └── Article.js
│
├── routes/                   # API-маршруты
│   ├── indexRoutes.js
│   ├── userRoutes.js
│   └── articleRoutes.js
│
├── viewsRoutes/              # HTML-страницы
│   ├── userPages.js          # PUG
│   └── articlePages.js       # EJS
│
├── views/                    # шаблоны
│   ├── index.pug
│   ├── users.pug
│   ├── user.pug
│   ├── articles.ejs
│   └── article.ejs
│
└── public/
    └── styles.css            # стили для HTML
```

🔐 Требуемые заголовки (для API)
Пользователи (/api/users):

```bash
Authorization: test
```

Статьи (/api/articles):

```bash
Authorization: test
x-role: admin
```

### ❗ Ошибки при отсутствии заголовков

- `401 Unauthorized` — если не передан заголовок `Authorization`
- `403 Forbidden` — если не передан `x-role` или он не `admin`

🛠 Используемые технологии
Node.js, Express.js
PUG — шаблонизатор для страниц пользователей
EJS — шаблонизатор для страниц статей
Morgan — логирование запросов
Swagger UI + OpenAPI 3.0 — документация
express-session — управление сессиями
Joi — валидация тела запроса

📌 Авторизация и валидация

Аутентификация через заголовок Authorization
Проверка прав через x-role: admin
Валидация username и password — через joi с ограничениями по длине

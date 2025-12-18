const express = require("express");
const session = require("express-session");
const morgan = require("morgan");
const path = require("path");

// Swagger UI
const { swaggerUi, swaggerDocument } = require("./swagger");

// маршруты
const indexRoutes = require("./routes/indexRoutes");
const userRoutes = require("./routes/userRoutes");
const articleRoutes = require("./routes/articleRoutes");

// HTML-страницы
const userPages = require("./viewsRoutes/userPages");
const articlePages = require("./viewsRoutes/articlePages");

// middleware
const errorHandler = require("./middlewares/errorHandler");

// создаём сервер
const app = express();

// =======================
// базовые мидлвары
// =======================
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: "very-secret-key",
    resave: false,
    saveUninitialized: true,
  })
);

// =======================
// Настройка шаблонизаторов
// =======================
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug"); // для PUG
app.engine("ejs", require("ejs").__express); // для EJS

// =======================
// Swagger Documentation
// =======================
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// =======================
// маршруты API (все начинаются с /api)
// =======================
app.use("/", indexRoutes);
app.use("/api/users", userRoutes);
app.use("/api/articles", articleRoutes);

// =======================
// маршруты HTML-страниц
// =======================
app.use("/users", userPages); // PUG
app.use("/articles", articlePages); // EJS

// =======================
// 404
// =======================
app.use((req, res) => {
  res.status(404).send("Route not found");
});

// =======================
// глобальный обработчик ошибок
// =======================
app.use(errorHandler);

// =======================
// запуск сервера
// =======================
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📘 Swagger Docs: http://localhost:${PORT}/docs`);
});

const express = require("express");
const session = require("express-session");
const morgan = require("morgan"); // <--- добавили morgan

// Swagger UI
const { swaggerUi, swaggerDocument } = require("./swagger");

// маршруты
const indexRoutes = require("./routes/indexRoutes");
const userRoutes = require("./routes/userRoutes");
const articleRoutes = require("./routes/articleRoutes");

// middleware
const errorHandler = require("./middlewares/errorHandler");

// создаём сервер
const app = express();

// =======================
// базовые мидлвары
// =======================
app.use(express.json());

// логирование запросов (morgan)
app.use(morgan("dev")); // <--- включили логирование

app.use(
  session({
    secret: "very-secret-key",
    resave: false,
    saveUninitialized: true,
  })
);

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

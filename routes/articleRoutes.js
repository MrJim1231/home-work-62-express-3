// routes/articleRoutes.js
const express = require("express");
const router = express.Router();

const controller = require("../controllers/articleController");
const auth = require("../middlewares/auth");
const articleAccess = require("../middlewares/articleAccess");

// ТЗ: для articles должна быть авторизация и проверка прав

router.get("/", auth, controller.getAll);

router.get("/:articleId", auth, articleAccess, controller.getById);

router.post("/", auth, controller.create);

router.put("/:articleId", auth, articleAccess, controller.update);

router.delete("/:articleId", auth, articleAccess, controller.remove);

module.exports = router;

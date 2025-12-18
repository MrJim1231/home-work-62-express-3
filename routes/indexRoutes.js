const express = require("express");
const router = express.Router();

const controller = require("../controllers/indexController");
const logger = require("../middlewares/logger");

// ТЗ: "/" — должен использовать логирование
router.get("/", logger, controller.home);

module.exports = router;

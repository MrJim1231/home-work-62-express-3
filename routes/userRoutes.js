// routes/userRoutes.js
const express = require("express");
const router = express.Router();

const controller = require("../controllers/userController");
const auth = require("../middlewares/auth");
const validateUser = require("../middlewares/validateUser");

// ТЗ: /users требует аутентификацию

router.get("/", auth, controller.getAll);

router.get("/:userId", auth, controller.getById);

router.post("/", auth, validateUser, controller.create);

router.put("/:userId", auth, validateUser, controller.update);

router.delete("/:userId", auth, controller.remove);

module.exports = router;

const express = require("express");
const controller = require("./controllers/index.controller");
const authMiddleware = require("../../middleware/auth.middleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createTodo);
router.get("/", controller.getTodos);
router.get("/:id", controller.getTodoById);
router.patch("/:id", controller.updateTodo);
router.delete("/:id", controller.deleteTodo);

module.exports = router;

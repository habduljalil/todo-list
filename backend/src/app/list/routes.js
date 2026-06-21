const express = require("express");
const controller = require("./controllers/index.controller");
const authMiddleware = require("../../middleware/auth.middleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createList);
router.get("/", controller.getLists);
router.delete("/:id", controller.deleteList);

module.exports = router;

const express = require("express");
const controller = require("./controllers/index.controller");
const ResponseDto = require("../../utils/response.dto");
const methodNotAllowed = require("../../utils/methodNotAllowed");

const router = express.Router();
const authMiddleware = require("../../middleware/auth.middleware");

router.post("/register", controller.register);
router.post("/login", controller.login);
// Return current user (reads token from cookie)
router.get("/me", authMiddleware, controller.me);
router.post("/logout", (req, res) => {
    res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
    return res.json(ResponseDto.success("Logged out successfully"));
});

// Explicitly return 405 for unsupported HTTP methods on auth endpoints
router.all("/register", (req, res) => methodNotAllowed(res));
router.all("/login", (req, res) => methodNotAllowed(res));
router.all("/me", (req, res) => methodNotAllowed(res));
router.all("/logout", (req, res) => methodNotAllowed(res));

module.exports = router;

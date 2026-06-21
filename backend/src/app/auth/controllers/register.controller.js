const ResponseDto = require("../../../utils/response.dto");
const validator = require("../validator");
const service = require("../services/index.service");
const handleError = require("../../../utils/handleError");

const COOKIE_OPTS = {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: process.env.NODE_ENV === "production",
};

async function register(req, res) {
    try {
        validator.validateRegister(req.body);

        const result = await service.register({
            username: req.body.username.trim(),
            email: req.body.email.trim().toLowerCase(),
            password: req.body.password,
        });

        res.cookie("token", result.token, COOKIE_OPTS);

        return res.status(201).json(
            ResponseDto.success("User registered successfully", { user: result.user })
        );
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { register };

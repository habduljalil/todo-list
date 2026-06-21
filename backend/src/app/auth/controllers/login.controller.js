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

async function login(req, res) {
    try {
        validator.validateLogin(req.body);

        const result = await service.login({
            email: req.body.email.trim().toLowerCase(),
            password: req.body.password,
        });

        res.cookie("token", result.token, COOKIE_OPTS);

        return res.status(200).json(
            ResponseDto.success("Login successful", { user: result.user })
        );
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { login };

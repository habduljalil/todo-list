const ApiError = require("../../utils/errorFormat");

function validateRegister(body) {
    if (!body) throw new ApiError("Request body is required", 400);

    if (!body.username || typeof body.username !== "string" || body.username.trim().length === 0) {
        throw new ApiError("Username is required", 400);
    }
    if (body.username.trim().length < 3 || body.username.trim().length > 50) {
        throw new ApiError("Username must be between 3 and 50 characters", 400);
    }
    if (!/^[a-zA-Z0-9_]+$/.test(body.username.trim())) {
        throw new ApiError("Username can only contain letters, numbers, and underscores", 400);
    }

    if (!body.email || typeof body.email !== "string" || body.email.trim().length === 0) {
        throw new ApiError("Email is required", 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
        throw new ApiError("Invalid email format", 400);
    }

    if (!body.password || typeof body.password !== "string") {
        throw new ApiError("Password is required", 400);
    }
    if (body.password.length < 8) {
        throw new ApiError("Password must be at least 8 characters", 400);
    }
}

function validateLogin(body) {
    if (!body) throw new ApiError("Request body is required", 400);

    if (!body.email || typeof body.email !== "string" || body.email.trim().length === 0) {
        throw new ApiError("Email is required", 400);
    }
    if (!body.password || typeof body.password !== "string") {
        throw new ApiError("Password is required", 400);
    }
}

module.exports = { validateRegister, validateLogin };

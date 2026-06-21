const ApiError = require("../../utils/errorFormat");

function validateCreateList(body) {
    if (!body) throw new ApiError("Request body is required", 400);
    if (!body.name || typeof body.name !== "string" || body.name.trim().length === 0) {
        throw new ApiError("Name is required", 400);
    }
    if (body.name.trim().length > 100) {
        throw new ApiError("Name cannot exceed 100 characters", 400);
    }
}

module.exports = { validateCreateList };

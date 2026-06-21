const ApiError = require("../../utils/errorFormat");

function validateCreateTodo(body) {
    if (!body) throw new ApiError("Request body is required", 400);

    if (!body.title || typeof body.title !== "string" || body.title.trim().length === 0) {
        throw new ApiError("Title is required", 400);
    }
    if (body.title.trim().length > 255) {
        throw new ApiError("Title cannot exceed 255 characters", 400);
    }
    if (body.description !== undefined && typeof body.description !== "string") {
        throw new ApiError("Description must be a string", 400);
    }
}

function validateUpdateTodo(body) {
    if (!body) throw new ApiError("Request body is required", 400);

    if (body.title !== undefined) {
        if (typeof body.title !== "string" || body.title.trim().length === 0) {
            throw new ApiError("Title must be a non-empty string", 400);
        }
        if (body.title.trim().length > 255) {
            throw new ApiError("Title cannot exceed 255 characters", 400);
        }
    }
    if (body.description !== undefined && typeof body.description !== "string") {
        throw new ApiError("Description must be a string", 400);
    }
    if (body.completed !== undefined && typeof body.completed !== "boolean") {
        throw new ApiError("Completed must be a boolean", 400);
    }
    if (body.title === undefined && body.description === undefined && body.completed === undefined) {
        throw new ApiError("At least one field (title, description, completed) is required", 400);
    }
}

module.exports = { validateCreateTodo, validateUpdateTodo };

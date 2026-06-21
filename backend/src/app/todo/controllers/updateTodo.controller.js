const ResponseDto = require("../../../utils/response.dto");
const validator = require("../validator");
const service = require("../services/index.service");
const handleError = require("../../../utils/handleError");
const ApiError = require("../../../utils/errorFormat");

async function updateTodo(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) throw new ApiError("Invalid todo id", 400);

        validator.validateUpdateTodo(req.body);

        const fields = {};
        if (req.body.title !== undefined) fields.title = req.body.title.trim();
        if (req.body.description !== undefined) fields.description = req.body.description.trim();
        if (req.body.completed !== undefined) fields.completed = req.body.completed;

        const todo = await service.updateTodo(id, req.user.id, fields);
        if (!todo) throw new ApiError("Todo not found", 404);

        return res.status(200).json(
            ResponseDto.success("Todo updated successfully", todo)
        );
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { updateTodo };

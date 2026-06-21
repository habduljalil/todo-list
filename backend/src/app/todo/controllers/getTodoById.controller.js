const ResponseDto = require("../../../utils/response.dto");
const service = require("../services/index.service");
const handleError = require("../../../utils/handleError");
const ApiError = require("../../../utils/errorFormat");

async function getTodoById(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) throw new ApiError("Invalid todo id", 400);

        const todo = await service.getTodoById(id, req.user.id);
        if (!todo) throw new ApiError("Todo not found", 404);

        return res.status(200).json(
            ResponseDto.success("Todo retrieved successfully", todo)
        );
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { getTodoById };

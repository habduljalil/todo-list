const ResponseDto = require("../../../utils/response.dto");
const service = require("../services/index.service");
const handleError = require("../../../utils/handleError");
const ApiError = require("../../../utils/errorFormat");

async function deleteTodo(req, res) {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) throw new ApiError("Invalid todo id", 400);

        const deleted = await service.deleteTodo(id, req.user.id);
        if (!deleted) throw new ApiError("Todo not found", 404);

        return res.status(200).json(
            ResponseDto.success("Todo deleted successfully", { id })
        );
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { deleteTodo };

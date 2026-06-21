const ResponseDto = require("../../../utils/response.dto");
const service = require("../services/index.service");
const handleError = require("../../../utils/handleError");

async function getTodos(req, res) {
    try {
        const listId = req.query.listId ? Number(req.query.listId) : null;
        const todos = await service.getTodos(req.user.id, listId);
        return res.status(200).json(
            ResponseDto.success("Todos retrieved successfully", todos)
        );
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { getTodos };

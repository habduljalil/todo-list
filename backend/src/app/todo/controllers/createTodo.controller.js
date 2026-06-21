const ResponseDto = require("../../../utils/response.dto");
const validator = require("../validator");
const service = require("../services/index.service");
const handleError = require("../../../utils/handleError");

async function createTodo(req, res) {
    try {
        validator.validateCreateTodo(req.body);

        const listId = req.body.listId ? Number(req.body.listId) : null;

        const result = await service.createTodo({
            userId: req.user.id,
            title: req.body.title.trim(),
            description: req.body.description ? req.body.description.trim() : null,
            listId,
        });

        return res.status(201).json(
            ResponseDto.success("Todo created successfully", result)
        );
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { createTodo };

const ResponseDto = require("../../../utils/response.dto");
const service = require("../services/index.service");
const handleError = require("../../../utils/handleError");

async function getLists(req, res) {
    try {
        const lists = await service.getLists(req.user.id);
        return res.status(200).json(ResponseDto.success("Lists retrieved successfully", lists));
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { getLists };

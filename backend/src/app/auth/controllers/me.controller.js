const ResponseDto = require("../../../utils/response.dto");
const handleError = require("../../../utils/handleError");

async function me(req, res) {
    try {
        // authMiddleware attaches decoded token payload to req.user
        const user = req.user || null;
        return res.status(200).json(ResponseDto.success("Current user", { user }));
    } catch (error) {
        return handleError(res, error);
    }
}

module.exports = { me };
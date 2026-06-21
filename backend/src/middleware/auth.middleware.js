const jwt = require("jsonwebtoken");
const ApiError = require("../utils/errorFormat");
const handleError = require("../utils/handleError");

function authMiddleware(req, res, next) {
    try {
        // Read from cookie first, fall back to Authorization header
        let token = req.cookies?.token;

        if (!token) {
            const authHeader = req.headers.authorization;
            if (authHeader && authHeader.startsWith("Bearer ")) {
                token = authHeader.split(" ")[1];
            }
        }

        if (!token) {
            throw new ApiError("Unauthorized: missing token", 401);
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev_secret");
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return handleError(res, new ApiError("Invalid or expired token", 401));
        }
        return handleError(res, error);
    }
}

module.exports = authMiddleware;

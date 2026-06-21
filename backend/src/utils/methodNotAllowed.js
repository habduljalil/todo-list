const ResponseDto = require("./response.dto");

/**
 * Send a 405 Method Not Allowed response using the standard ResponseDto.
 * @param {import('express').Response} res
 * @param {string} [message]
 */
function methodNotAllowed(res, message = "Method Not Allowed") {
  return res.status(405).json(ResponseDto.error(message, 405));
}

module.exports = methodNotAllowed;

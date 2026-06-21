const repository = require("../repository");

async function getTodoById(id, userId) {
    return repository.getTodoById(id, userId);
}

module.exports = { getTodoById };

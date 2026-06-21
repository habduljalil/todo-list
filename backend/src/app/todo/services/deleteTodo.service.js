const repository = require("../repository");

async function deleteTodo(id, userId) {
    return repository.deleteTodo(id, userId);
}

module.exports = { deleteTodo };

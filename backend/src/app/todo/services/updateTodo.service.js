const repository = require("../repository");

async function updateTodo(id, userId, fields) {
    return repository.updateTodo(id, userId, fields);
}

module.exports = { updateTodo };

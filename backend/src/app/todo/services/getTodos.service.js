const repository = require("../repository");

async function getTodos(userId, listId) {
    return repository.getTodos(userId, listId);
}

module.exports = { getTodos };

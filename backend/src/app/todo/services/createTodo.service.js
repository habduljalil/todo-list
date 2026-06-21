const repository = require("../repository");

async function createTodo({ userId, title, description, listId }) {
    return repository.createTodo({ userId, title, description, listId });
}

module.exports = { createTodo };

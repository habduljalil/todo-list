const repository = require("../repository");

async function createList({ userId, name }) { return repository.createList({ userId, name }); }
async function getLists(userId) { return repository.getLists(userId); }
async function deleteList(id, userId) { return repository.deleteList(id, userId); }

module.exports = { createList, getLists, deleteList };

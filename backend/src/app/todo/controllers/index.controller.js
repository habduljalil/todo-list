const { createTodo } = require("./createTodo.controller");
const { getTodos } = require("./getTodos.controller");
const { getTodoById } = require("./getTodoById.controller");
const { updateTodo } = require("./updateTodo.controller");
const { deleteTodo } = require("./deleteTodo.controller");

module.exports = { createTodo, getTodos, getTodoById, updateTodo, deleteTodo };

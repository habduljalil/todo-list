const { createTodo } = require("./createTodo.service");
const { getTodos } = require("./getTodos.service");
const { getTodoById } = require("./getTodoById.service");
const { updateTodo } = require("./updateTodo.service");
const { deleteTodo } = require("./deleteTodo.service");

module.exports = { createTodo, getTodos, getTodoById, updateTodo, deleteTodo };

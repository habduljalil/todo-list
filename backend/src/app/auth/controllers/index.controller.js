const { register } = require("./register.controller");
const { login } = require("./login.controller");
const { me } = require("./me.controller");

module.exports = { register, login, me };

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../../../database");
const ApiError = require("../../../utils/errorFormat");

async function login({ email, password }) {
    const result = await pool.query(
        "SELECT id, username, email, password_hash FROM users WHERE email = $1",
        [email]
    );

    if (result.rows.length === 0) {
        throw new ApiError("Invalid email or password", 401);
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
        throw new ApiError("Invalid email or password", 401);
    }

    const token = jwt.sign(
        { id: user.id, username: user.username, email: user.email },
        process.env.JWT_SECRET || "dev_secret",
        { expiresIn: "7d" }
    );

    return {
        token,
        user: { id: user.id, username: user.username, email: user.email },
    };
}

module.exports = { login };

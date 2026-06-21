const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../../../database");
const ApiError = require("../../../utils/errorFormat");

async function register({ username, email, password }) {
    const existing = await pool.query(
        "SELECT id FROM users WHERE email = $1 OR username = $2",
        [email, username]
    );

    if (existing.rows.length > 0) {
        throw new ApiError("Username or email already in use", 409);
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
        `INSERT INTO users (username, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, username, email, created_at AS "createdAt"`,
        [username, email, passwordHash]
    );

    const user = result.rows[0];
    const token = jwt.sign(
        { id: user.id, username: user.username, email: user.email },
        process.env.JWT_SECRET || "dev_secret",
        { expiresIn: "7d" }
    );

    return { token, user };
}

module.exports = { register };

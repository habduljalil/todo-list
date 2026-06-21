const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || "todoapp",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "changeme",
});

// Schema is owned by the database layer (database/init.sql).
// This function only verifies the connection is alive before the server starts.
async function initializeDatabase() {
    await pool.query("SELECT 1");
    console.log("Connected to PostgreSQL");
}

module.exports = { pool, initializeDatabase };

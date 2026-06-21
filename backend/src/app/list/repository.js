const { pool } = require("../../database");

async function createList({ userId, name }) {
    const result = await pool.query(
        `INSERT INTO lists (user_id, name)
         VALUES ($1, $2)
         RETURNING id, user_id AS "userId", name, created_at AS "createdAt"`,
        [userId, name]
    );
    return result.rows[0];
}

async function getLists(userId) {
    const result = await pool.query(
        `SELECT id, user_id AS "userId", name, created_at AS "createdAt"
         FROM lists
         WHERE user_id = $1
         ORDER BY created_at ASC`,
        [userId]
    );
    return result.rows;
}

async function deleteList(id, userId) {
    const result = await pool.query(
        `DELETE FROM lists WHERE id = $1 AND user_id = $2 RETURNING id`,
        [id, userId]
    );
    return result.rows[0];
}

module.exports = { createList, getLists, deleteList };

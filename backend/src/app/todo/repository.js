const { pool } = require("../../database");

async function createTodo({ userId, listId, title, description }) {
    const result = await pool.query(
        `INSERT INTO todos (user_id, list_id, title, description)
         VALUES ($1, $2, $3, $4)
         RETURNING id, user_id AS "userId", list_id AS "listId", title, description, completed,
                   created_at AS "createdAt", updated_at AS "updatedAt"`,
        [userId, listId || null, title, description || null]
    );
    return result.rows[0];
}

async function getTodos(userId, listId) {
    const result = listId
        ? await pool.query(
            `SELECT id, user_id AS "userId", list_id AS "listId", title, description, completed,
                    created_at AS "createdAt", updated_at AS "updatedAt"
             FROM todos
             WHERE user_id = $1 AND list_id = $2
             ORDER BY created_at ASC`,
            [userId, listId]
          )
        : await pool.query(
            `SELECT id, user_id AS "userId", list_id AS "listId", title, description, completed,
                    created_at AS "createdAt", updated_at AS "updatedAt"
             FROM todos
             WHERE user_id = $1
             ORDER BY created_at ASC`,
            [userId]
          );
    return result.rows;
}

async function getTodoById(id, userId) {
    const result = await pool.query(
        `SELECT id, user_id AS "userId", title, description, completed,
                created_at AS "createdAt", updated_at AS "updatedAt"
         FROM todos
         WHERE id = $1 AND user_id = $2`,
        [id, userId]
    );
    return result.rows[0];
}

async function updateTodo(id, userId, fields) {
    const updates = [];
    const values = [];
    let paramCount = 1;

    if (fields.title !== undefined) {
        updates.push(`title = $${paramCount++}`);
        values.push(fields.title);
    }
    if (fields.description !== undefined) {
        updates.push(`description = $${paramCount++}`);
        values.push(fields.description);
    }
    if (fields.completed !== undefined) {
        updates.push(`completed = $${paramCount++}`);
        values.push(fields.completed);
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id, userId);

    const result = await pool.query(
        `UPDATE todos
         SET ${updates.join(", ")}
         WHERE id = $${paramCount++} AND user_id = $${paramCount}
         RETURNING id, user_id AS "userId", title, description, completed,
                   created_at AS "createdAt", updated_at AS "updatedAt"`,
        values
    );
    return result.rows[0];
}

async function deleteTodo(id, userId) {
    const result = await pool.query(
        `DELETE FROM todos WHERE id = $1 AND user_id = $2 RETURNING id`,
        [id, userId]
    );
    return result.rows[0];
}

module.exports = { createTodo, getTodos, getTodoById, updateTodo, deleteTodo };

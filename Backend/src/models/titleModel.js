import pool from "../config/db.js";

// each title belongs to one user and is deleted together with that user
export async function createTitlesTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS titles (
id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
name VARCHAR(40) NOT NULL,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}
export async function findAll(userId) {
  const result = await pool.query(
    "SELECT id, name FROM titles WHERE user_id = $1 ORDER BY id",
    [userId],
  );
  return result.rows;
}
export async function create(userId, name) {
  const result = await pool.query(
    "INSERT INTO titles (user_id, name) VALUES ($1, $2) RETURNING id, name",
    [userId, name],
  );
  return result.rows[0];
}
// user_id in WHERE stops anyone deleting another user's title
export async function remove(userId, id) {
  const result = await pool.query(
    "DELETE FROM titles WHERE id = $1 AND user_id = $2 RETURNING id, name",
    [id, userId],
  );
  return result.rows[0];
}

import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(30) NOT NULL,
      email VARCHAR(255) NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'student'
        CHECK (role IN ('admin', 'student')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  
  await pool.query(`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'student'
  `);

  
  await pool.query("ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check");
  await pool.query("UPDATE users SET role = 'admin' WHERE LOWER(role) = 'admin'");
  await pool.query("UPDATE users SET role = 'student' WHERE role NOT IN ('admin', 'student')");
  await pool.query(
    "ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('admin', 'student'))",
  );
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT");

  await pool.query(
    "CREATE UNIQUE INDEX IF NOT EXISTS users_username_lower_idx ON users (LOWER(username))",
  );
  await pool.query(
    "CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_idx ON users (LOWER(email))",
  );
}

const PUBLIC_COLUMNS = "id, username, email, role,avatar_path, created_at";

export async function findByUsername(username) {
  const result = await pool.query(
    "SELECT * FROM users WHERE LOWER(username) = LOWER($1)",
    [username],
  );
  return result.rows[0];
}

export async function findByEmail(email) {
  const result = await pool.query(
    "SELECT * FROM users WHERE LOWER(email) = LOWER($1)",
    [email],
  );
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser(username, email, passwordHash, role = "student") {
  const result = await pool.query(
    `INSERT INTO users (username, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_COLUMNS}`,
    [username, email, passwordHash, role],
  );
  return result.rows[0];
}

export async function findAllUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id`,
  );
  return result.rows;
}


export async function updateUser(id, username, email, role, passwordHash = null) {
  const result = await pool.query(
    `UPDATE users
     SET username = $1, email = $2, role = $3,
         password_hash = COALESCE($4, password_hash)
     WHERE id = $5
     RETURNING ${PUBLIC_COLUMNS}`,
    [username, email, role, passwordHash, id],
  );
  return result.rows[0];
}

export async function removeUser(id) {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id],
  );
  return result.rows[0];
}

export async function upsertAdmin(username, email, passwordHash) {
  const existing = await findByEmail(email);
  if (existing) {
    await pool.query("UPDATE users SET role = 'admin' WHERE id = $1", [existing.id]);
    return;
  }
  if (await findByUsername(username)) {
    throw new Error(`ADMIN_USERNAME "${username}" is already used by another account`);
  }
  await createUser(username, email, passwordHash, "admin");
}
export async function setAvatar(id, avatarPath) {
  const result = await pool.query(
    `UPDATE users SET avatar_path = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [avatarPath, id],
  );
  return result.rows[0];
}
import pg from 'pg';

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Use parameterised queries only: query('SELECT * FROM users WHERE id = $1', [id])
export const query = (text, params) => pool.query(text, params);

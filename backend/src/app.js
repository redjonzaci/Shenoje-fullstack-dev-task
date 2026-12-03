import express from 'express';
import cors from 'cors';
import { query } from './db.js';

export const app = express();
app.use(cors());
app.use(express.json());

// Fake auth: the frontend sends the "logged in" user's id in this header.
// Treat it as trusted identity, but check that the user exists.
app.use(async (req, res, next) => {
  const id = Number(req.header('X-User-Id'));
  if (!Number.isInteger(id) || id <= 0) return next();
  const { rows } = await query('SELECT id, name, email FROM users WHERE id = $1', [id]);
  req.user = rows[0];
  next();
});

app.get('/api/health', async (_req, res) => {
  const { rows } = await query('SELECT count(*)::int AS notes FROM notes');
  res.json({ ok: true, ...rows[0] });
});

// Unauthenticated helper so the frontend can render a user switcher.
app.get('/api/users', async (_req, res) => {
  const { rows } = await query('SELECT id, name, email FROM users ORDER BY id');
  res.json(rows);
});

// TODO: your routes go here.

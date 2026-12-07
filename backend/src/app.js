import express from 'express';
import cors from 'cors';
import { query } from './db.js';
import { sendError } from './errors.js';
import { parsePositiveInt } from './validate.js';
import { notesRouter } from './notes.js';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Fake auth: the frontend sends the chosen user's id. Trust it only after
// checking that the user exists. Public routes below do not require it.
app.use(async (req, _res, next) => {
  try {
    const raw = req.header('X-User-Id');
    if (raw == null || raw === '') return next();
    const id = parsePositiveInt(raw);
    if (id == null) {
      req.authError = 'invalid';
      return next();
    }
    const { rows } = await query('SELECT id, name, email FROM users WHERE id = $1', [id]);
    if (!rows[0]) req.authError = 'unknown';
    else req.user = rows[0];
    next();
  } catch (err) {
    next(err);
  }
});

app.get('/api/health', async (_req, res, next) => {
  try {
    const { rows } = await query('SELECT count(*)::int AS notes FROM notes');
    res.json({ ok: true, ...rows[0] });
  } catch (err) {
    next(err);
  }
});

app.get('/api/users', async (_req, res, next) => {
  try {
    const { rows } = await query('SELECT id, name, email FROM users ORDER BY id');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

app.use('/api', notesRouter);

app.use('/api', (_req, res) => {
  sendError(res, 404, 'Adresa nuk u gjet.');
});

app.use((err, _req, res, next) => {
  // http://expressjs.com/en/5x/guide/error-handling/#the-default-error-handler
  if (res.headersSent) return next(err);
  // https://expressjs.com/en/resources/middleware/body-parser/#errors
  if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
    return sendError(res, 400, 'Kërkesa nuk është JSON i vlefshëm.');
  }
  if (err?.type === 'entity.too.large') {
    return sendError(res, 400, 'Kërkesa është shumë e madhe.');
  }
  console.error(err);
  sendError(res, 500, 'Ndodhi një gabim. Provoni përsëri.');
});

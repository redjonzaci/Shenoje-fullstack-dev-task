import { Router } from 'express';
import { query } from './db.js';
import { sendError } from './errors.js';
import { parseNoteId, parsePatch } from './validate.js';

export const notesRouter = Router();

const NOT_FOUND = 'Shënimi nuk u gjet.';
const READ_ONLY = 'Ky shënim është i ndarë me ju vetëm për lexim.';
const NOT_IN_TRASH = 'Shënimi nuk është në kosh.';

export function requireUser(req, res, next) {
  if (req.user) return next();
  if (req.authError === 'unknown') {
    return sendError(res, 401, 'Përdoruesi nuk ekziston.');
  }
  if (req.authError === 'invalid') {
    return sendError(res, 401, 'Përdoruesi nuk është i vlefshëm.');
  }
  return sendError(res, 401, 'Mungon përdoruesi. Zgjidhni një përdorues dhe provoni përsëri.');
}

const noteSelect = `
  SELECT n.id, n.title, n.body, n.meeting_at, n.duration_sec, n.updated_at,
         u.name AS owner_name,
         (n.user_id = $2) AS owned,
         EXISTS (
           SELECT 1 FROM note_shares s WHERE s.note_id = n.id AND s.user_id = $2
         ) AS shared,
         EXISTS (SELECT 1 FROM trash t WHERE t.note_id = n.id) AS trashed,
         (SELECT count(*)::int FROM note_shares s WHERE s.note_id = n.id) AS share_count
  FROM notes n
  JOIN users u ON u.id = n.user_id
  WHERE n.id = $1
`;

async function loadNote(id, userId) {
  const { rows } = await query(noteSelect, [id, userId]);
  return rows[0] ?? null;
}

function access(note) {
  if (!note || note.trashed || (!note.owned && !note.shared)) return 'hidden';
  if (note.owned) return 'owner';
  return 'reader';
}

function present(note) {
  return {
    id: note.id,
    title: note.title,
    body: note.body,
    meeting_at: note.meeting_at,
    duration_sec: note.duration_sec,
    updated_at: note.updated_at,
    owned: note.owned,
    owner_name: note.owner_name,
    share_count: note.share_count,
  };
}

notesRouter.get('/notes', requireUser, async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT n.id, n.title, n.meeting_at, n.duration_sec,
              left(n.body, 180) AS excerpt,
              (SELECT count(*)::int FROM note_shares s WHERE s.note_id = n.id) AS share_count
       FROM notes n
       WHERE n.user_id = $1
         AND NOT EXISTS (SELECT 1 FROM trash t WHERE t.note_id = n.id)
       ORDER BY n.meeting_at DESC, n.id DESC`,
      [req.user.id],
    );
    res.json({ success: true, notes: rows });
  } catch (err) {
    next(err);
  }
});

notesRouter.get('/notes/shared', requireUser, async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT n.id, n.title, n.meeting_at, n.duration_sec,
              left(n.body, 180) AS excerpt,
              u.name AS owner_name
       FROM notes n
       JOIN note_shares s ON s.note_id = n.id AND s.user_id = $1
       JOIN users u ON u.id = n.user_id
       WHERE NOT EXISTS (SELECT 1 FROM trash t WHERE t.note_id = n.id)
       ORDER BY n.meeting_at DESC, n.id DESC`,
      [req.user.id],
    );
    res.json({ success: true, notes: rows });
  } catch (err) {
    next(err);
  }
});

notesRouter.get('/notes/:id', requireUser, async (req, res, next) => {
  try {
    const parsed = parseNoteId(req.params.id);
    if (!parsed.ok) return sendError(res, 400, parsed.message);
    const note = await loadNote(parsed.id, req.user.id);
    if (access(note) === 'hidden') return sendError(res, 404, NOT_FOUND);
    res.json({ success: true, note: present(note) });
  } catch (err) {
    next(err);
  }
});

notesRouter.patch('/notes/:id', requireUser, async (req, res, next) => {
  try {
    const parsedId = parseNoteId(req.params.id);
    if (!parsedId.ok) return sendError(res, 400, parsedId.message);
    const parsed = parsePatch(req.body);
    if (!parsed.ok) return sendError(res, 400, parsed.message, { errors: parsed.errors });

    const note = await loadNote(parsedId.id, req.user.id);
    const who = access(note);
    if (who === 'hidden') return sendError(res, 404, NOT_FOUND);
    if (who === 'reader') return sendError(res, 403, READ_ONLY);

    await query(
      `UPDATE notes
       SET title = COALESCE($2, title),
           body = COALESCE($3, body),
           updated_at = now()
       WHERE id = $1 AND user_id = $4`,
      [parsedId.id, parsed.data.title ?? null, parsed.data.body ?? null, req.user.id],
    );
    const updated = await loadNote(parsedId.id, req.user.id);
    res.json({ success: true, note: present(updated) });
  } catch (err) {
    next(err);
  }
});

notesRouter.delete('/notes/:id', requireUser, async (req, res, next) => {
  try {
    const parsed = parseNoteId(req.params.id);
    if (!parsed.ok) return sendError(res, 400, parsed.message);
    const note = await loadNote(parsed.id, req.user.id);
    const who = access(note);
    if (who === 'hidden') return sendError(res, 404, NOT_FOUND);
    if (who === 'reader') return sendError(res, 403, READ_ONLY);
    try {
      await query('INSERT INTO trash (user_id, note_id) VALUES ($1, $2)', [req.user.id, parsed.id]);
    } catch (err) {
      if (err.code === '23505') return sendError(res, 404, NOT_FOUND);
      throw err;
    }
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

notesRouter.get('/trash', requireUser, async (req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT n.id, n.title, t.created_at AS trashed_at
       FROM trash t
       JOIN notes n ON n.id = t.note_id
       WHERE t.user_id = $1
       ORDER BY t.created_at DESC, t.id DESC`,
      [req.user.id],
    );
    res.json({ success: true, notes: rows });
  } catch (err) {
    next(err);
  }
});

notesRouter.post('/trash/:id/restore', requireUser, async (req, res, next) => {
  try {
    const parsed = parseNoteId(req.params.id);
    if (!parsed.ok) return sendError(res, 400, parsed.message);
    const { rowCount } = await query(
      'DELETE FROM trash WHERE note_id = $1 AND user_id = $2',
      [parsed.id, req.user.id],
    );
    if (!rowCount) return sendError(res, 404, NOT_IN_TRASH);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

notesRouter.delete('/trash/:id', requireUser, async (req, res, next) => {
  try {
    const parsed = parseNoteId(req.params.id);
    if (!parsed.ok) return sendError(res, 400, parsed.message);
    const { rowCount } = await query(
      `DELETE FROM notes n
       USING trash t
       WHERE n.id = t.note_id
         AND n.id = $1
         AND t.user_id = $2`,
      [parsed.id, req.user.id],
    );
    if (!rowCount) return sendError(res, 404, NOT_IN_TRASH);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

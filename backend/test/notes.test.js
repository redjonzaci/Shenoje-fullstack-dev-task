import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { pool } from '../src/db.js';

// Seed facts these tests rely on (db/02_seed.sql):
//   note 33: owned by Besnik (2), shared with Arta (1)
//   note 1:  owned by Arta (1), not shared with Erion (4)
//   note 9:  owned by Erion (4), shared with Drita (3), in Erion's trash
//   note 6:  owned by Besnik (2), shared with Drita (3)
// Tests that change data put it back in `finally`.

let server;
const call = async (path, init = {}) => {
  if (!server) {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
  }
  const { port } = server.address();
  return fetch(`http://localhost:${port}${path}`, init);
};

const as = (userId, extra = {}) => ({
  ...extra,
  headers: { 'X-User-Id': String(userId), ...(extra.headers ?? {}) },
});

const json = (userId, method, body) =>
  as(userId, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

// Every error must be our own JSON shape, never an HTML page or a stack.
const assertJsonError = async (res, status) => {
  assert.equal(res.status, status);
  assert.match(res.headers.get('content-type') ?? '', /application\/json/);
  const body = await res.json();
  assert.equal(body.success, false);
  assert.equal(typeof body.message, 'string');
  assert.ok(body.message.length > 0);
  return body;
};

after(() => {
  server?.close();
  pool.end();
});

test('editing a note shared with you returns 403', async () => {
  const res = await call('/api/notes/33', json(1, 'PATCH', { title: 'Ndryshim' }));
  const body = await assertJsonError(res, 403);
  assert.equal(body.message, 'Ky shënim është i ndarë me ju vetëm për lexim.');
});

test('reading someone else\'s note that is not shared with you returns 404', async () => {
  const res = await call('/api/notes/1', as(4));
  await assertJsonError(res, 404);
});

test('a note is visible to its owner and to the people it is shared with', async () => {
  const owner = await call('/api/notes/33', as(2));
  assert.equal(owner.status, 200);
  assert.equal((await owner.json()).note.owned, true);

  const reader = await call('/api/notes/33', as(1));
  assert.equal(reader.status, 200);
  const body = await reader.json();
  assert.equal(body.note.owned, false);
  assert.equal(body.note.owner_name, 'Besnik Hoxha');
});

test('a note in the trash is hidden from its owner and from the reader', async () => {
  // Note 9 is already in Erion's trash and shared with Drita.
  assert.equal((await call('/api/notes/9', as(4))).status, 404);
  assert.equal((await call('/api/notes/9', as(3))).status, 404);
});

test('a trashed note disappears from the shared list and comes back after restore', async () => {
  const sharedIds = async () => {
    const res = await call('/api/notes/shared', as(3));
    assert.equal(res.status, 200);
    return (await res.json()).notes.map((n) => n.id);
  };

  try {
    assert.ok((await sharedIds()).includes(6), 'note 6 starts in Drita\'s shared list');

    // Besnik moves note 6 to the trash.
    const trashed = await call('/api/notes/6', as(2, { method: 'DELETE' }));
    assert.equal(trashed.status, 200);
    assert.ok(!(await sharedIds()).includes(6), 'trashed note is gone from the shared list');
    assert.equal((await call('/api/notes/6', as(3))).status, 404);

    // Besnik restores it.
    const restored = await call('/api/trash/6/restore', as(2, { method: 'POST' }));
    assert.equal(restored.status, 200);
    assert.ok((await sharedIds()).includes(6), 'restored note is back in the shared list');
  } finally {
    await pool.query('DELETE FROM trash WHERE note_id = $1', [6]);
  }
});

test('a note that is not in your trash cannot be restored', async () => {
  const res = await call('/api/trash/1/restore', as(2, { method: 'POST' }));
  await assertJsonError(res, 404);
});

test('permanently deleting a trashed note removes it and its shares', async () => {
  const { rows } = await pool.query(
    `INSERT INTO notes (user_id, title, body, meeting_at, duration_sec)
     VALUES (1, 'Test: fshirje e përhershme', 'Shënim i përkohshëm testi.', now(), 60)
     RETURNING id`,
  );
  const id = rows[0].id;
  try {
    await pool.query('INSERT INTO note_shares (note_id, user_id) VALUES ($1, 2)', [id]);
    assert.equal((await call(`/api/notes/${id}`, as(1, { method: 'DELETE' }))).status, 200);

    // Only the owner can delete from the trash: Besnik is not allowed.
    const stranger = await call(`/api/trash/${id}`, as(2, { method: 'DELETE' }));
    await assertJsonError(stranger, 404);

    const res = await call(`/api/trash/${id}`, as(1, { method: 'DELETE' }));
    assert.equal(res.status, 200);
    const { rowCount } = await pool.query('SELECT 1 FROM notes WHERE id = $1', [id]);
    assert.equal(rowCount, 0);
  } finally {
    await pool.query('DELETE FROM notes WHERE id = $1', [id]);
  }
});

test('the owner can edit their own note and the change is saved', async () => {
  const { rows } = await pool.query('SELECT title, body, updated_at FROM notes WHERE id = 2');
  const original = rows[0];
  try {
    const res = await call('/api/notes/2', json(1, 'PATCH', { title: '  Planifikimi i sprintit  ' }));
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.note.title, 'Planifikimi i sprintit', 'title is trimmed');
    assert.equal(body.note.body, original.body, 'body is untouched when not sent');
    assert.ok(new Date(body.note.updated_at) > new Date(original.updated_at));
  } finally {
    await pool.query('UPDATE notes SET title = $2, body = $3, updated_at = $4 WHERE id = $1', [
      2,
      original.title,
      original.body,
      original.updated_at,
    ]);
  }
});

test('an empty title returns 400 with a message for the title field', async () => {
  const res = await call('/api/notes/2', json(1, 'PATCH', { title: '   ' }));
  const body = await assertJsonError(res, 400);
  assert.equal(body.message, 'Titulli nuk mund të jetë bosh.');
  assert.equal(body.errors.title, 'Titulli nuk mund të jetë bosh.');
});

test('a PATCH with unknown fields or no fields returns 400', async () => {
  await assertJsonError(await call('/api/notes/2', json(1, 'PATCH', { owner: 3 })), 400);
  await assertJsonError(await call('/api/notes/2', json(1, 'PATCH', {})), 400);
});

test('invalid JSON returns our own 400 error', async () => {
  const res = await call(
    '/api/notes/2',
    as(1, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: '{nuk-eshte-json' }),
  );
  await assertJsonError(res, 400);
});

test('an invalid id returns our own 400 error', async () => {
  await assertJsonError(await call('/api/notes/abc', as(1)), 400);
  await assertJsonError(await call('/api/notes/1.5', as(1)), 400);
  await assertJsonError(await call('/api/notes/0', as(1)), 400);
});

test('an id above the Postgres integer range is rejected before the query', async () => {
  await assertJsonError(await call('/api/notes/3000000000', as(1)), 400);
  await assertJsonError(await call('/api/trash/3000000000/restore', as(1, { method: 'POST' })), 400);
  // The largest valid id is a normal lookup, not an error.
  await assertJsonError(await call('/api/notes/2147483647', as(1)), 404);
});

test('a missing or unknown user returns 401', async () => {
  await assertJsonError(await call('/api/notes'), 401);
  await assertJsonError(await call('/api/notes', as(9999)), 401);
});

test('an unknown /api route returns our JSON 404', async () => {
  const res = await call('/api/xyz', as(1));
  await assertJsonError(res, 404);
});

test('own notes list leaves out trashed notes and the full body', async () => {
  const res = await call('/api/notes', as(1));
  assert.equal(res.status, 200);
  const { notes } = await res.json();
  assert.ok(!notes.some((n) => n.id === 12), 'note 12 is in Arta\'s trash');
  assert.ok(notes.every((n) => !('body' in n)));
});

test('the trash lists the user\'s trashed notes', async () => {
  const res = await call('/api/trash', as(4));
  assert.equal(res.status, 200);
  const { notes } = await res.json();
  assert.deepEqual(notes.map((n) => n.id), [9]);
});

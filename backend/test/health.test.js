import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../src/app.js';
import { pool } from '../src/db.js';

// Example test: starts the app on a random port and calls it with fetch.
// Use the same pattern for your authorization tests.
let server;
const call = async (path, init) => {
  if (!server) {
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
  }
  const { port } = server.address();
  return fetch(`http://localhost:${port}${path}`, init);
};
after(() => { server?.close(); pool.end(); });

test('health endpoint reports seeded notes', async () => {
  const res = await call('/api/health');
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.ok(body.notes > 0);
});

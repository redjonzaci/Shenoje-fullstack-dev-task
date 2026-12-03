-- Indexes for the list queries in backend/src/notes.js.
-- Added after the schema, as the README asks. Safe to re-run.

-- GET /api/notes: a user's notes, newest meeting first.
CREATE INDEX IF NOT EXISTS notes_user_meeting_idx ON notes (user_id, meeting_at DESC);

-- GET /api/notes/shared: shares looked up by the reader.
CREATE INDEX IF NOT EXISTS note_shares_user_idx ON note_shares (user_id);

-- GET /api/trash: a user's trash, most recently trashed first.
CREATE INDEX IF NOT EXISTS trash_user_created_idx ON trash (user_id, created_at DESC);

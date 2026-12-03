-- Shënime Takimesh: database schema
-- Loaded automatically by docker-compose on first start (see README).
-- Do not change or drop anything defined here. If you want indexes, add them
-- in db/03_indexes.sql.

CREATE TABLE users (
  id          INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name        TEXT        NOT NULL,
  email       TEXT        NOT NULL UNIQUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- A note written from a recorded meeting. Notes are created by the recording
-- app, so in this exercise they already exist: you only read, edit and trash them.
CREATE TABLE notes (
  id            INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id       INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE, -- the owner
  title         TEXT        NOT NULL,
  body          TEXT        NOT NULL,  -- Markdown
  meeting_at    TIMESTAMPTZ NOT NULL,  -- when the meeting took place
  duration_sec  INTEGER     NOT NULL CHECK (duration_sec > 0),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- A note shared with another user. Shared notes are read-only for that user.
CREATE TABLE note_shares (
  note_id    INTEGER     NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  user_id    INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE, -- who it is shared with
  shared_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (note_id, user_id)
);

-- The trash. Moving a note to the trash adds a row here; the note itself is
-- not changed. A note with a trash row is hidden everywhere: from its owner's
-- notes AND from everyone it is shared with.
--   restore            = delete the trash row
--   delete permanently = delete the note (its trash row and shares go with it)
CREATE TABLE trash (
  id          INTEGER     GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id     INTEGER     NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  note_id     INTEGER     NOT NULL UNIQUE REFERENCES notes(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()  -- when it was trashed
);

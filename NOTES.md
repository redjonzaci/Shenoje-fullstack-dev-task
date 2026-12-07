# Notes

## How to run it

The setup in the README is unchanged, with three additions.

- **Database indexes.** `db/03_indexes.sql` adds indexes for the list queries. Docker applies it only when the volume is created. If you already ran the app before this change, either run `docker compose down -v && docker compose up -d` or apply the file once with `psql`.
- **Backend tests.** `npm test` in `backend/` (needs Postgres running).
- **Frontend tests.** `npm test` in `frontend/`. The frontend `npm run build` also still works.

Then open http://localhost:5173. The app starts on Arta's notes at `/u/1/notes`, and the user picker in the sidebar switches the user.

## Libraries added and why

| Library | Where | Why |
|---|---|---|
| `react-router-dom` 7 | frontend | Each view needs its own URL, and the unsaved-changes prompt uses `useBlocker`, which only exists with a data router (`createBrowserRouter`). |
| `react-markdown` | frontend | Renders note bodies as Markdown. Raw HTML is not rendered, so a `<script>` written in a note shows as text. |
| `remark-gfm` | frontend | Tables and task lists, which the seed notes use. |
| `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` 6 | frontend (dev) | Component tests. jest-dom 6 is pinned because v8 expects Vitest 5. |

No library was added to the backend. Express, `pg` and `zod` were already there. There is no data-fetching library: the lists are small, so `src/useLoad.js` and `src/api.js` do the job.

## Decisions and trade-offs

**Access rules.** Every note request loads the note once with three flags: owned, shared with me, and trashed. The rules are then applied in code:

- A note that is missing, not owned or shared with me, or in the trash returns `404`. A trashed note is hidden from its owner too, as the README requires.
- A shared reader who tries to edit or trash the note gets `403`.

**Errors.** Every `/api` error uses `{ "success": false, "message": "..." }`, with a message in Albanian that the UI shows as it is. Invalid ids, invalid JSON and invalid bodies return `400`. Validation errors also come back per field (`errors.title`, `errors.body`), and the form shows them under the input.

**Id range.** `notes.id` is a Postgres `integer`, so the largest possible id is 2,147,483,647. Ids above that return `400` before any query runs. A number inside the range that doesn't exist returns `404`.

**Trash ids.** The `:id` in `/api/trash/...` is the note id, because a note has at most one trash row.

**Batch actions are not atomic.** Restore and permanent delete for several notes run as one request per note, in order, and stop at the first error. The toast says how many went through. A server-side batch endpoint in one transaction would be cleaner. I didn't build one because the README does not ask for it.

**Unsaved changes.** Moving to another page with an unsaved draft asks first. Closing the tab shows the browser's own warning.

**Dates.** Month names are written out in Albanian. The browser's `Intl` output for the `sq` locale came out in English.

**Excerpts.** List cards show the first 180 characters of the body as plain text, with Markdown markers removed.

**Auth.** Auth is faked, as the README says. The user id is sent in the `X-User-Id` header and taken from the URL, so anyone can act as any user. This is not a security boundary.

## Known gaps

- I didn't record a screen video.
- In the browser I checked the lists for Arta and Drita, a shared note, and the trash page at 375px. I did not click through the destructive flows in the browser, to keep the seed data intact. Those flows are covered by backend and frontend tests.
- The API returns a JSON `404` for a wrong method on a known path, where `405` would be more precise.
- The frontend bundle is about 500 kB. Vite prints a warning, and I did not add code splitting.
- The Inter font is loaded from Google Fonts.

## What I would do with more time

- A batch endpoint for restore and permanent delete, in one transaction.
- Server-side search and pagination, once the number of notes grows.
- Real authentication instead of the header.
- End-to-end tests with Playwright, covering the full save, trash and restore flow against a real database.

## Time spent

About 7 minutes of wall-clock time, measured with the machine clock from the start of the build (14:00:20 UTC) to the last verification step (14:07:45 UTC). This is the implementation session only. It does not include the planning conversation before it, and it is not focused effort, so read it as an upper bound on hands-on time rather than a measure of skill.

## AI assistance

I used two chat sessions: one to plan and build the entire thing, and another to understand what was built (i am still using this one).

### Prompts used (to give some insight into my way of thinking)

- implement section 3 (Requirements) of @README.md, including the optional subsection, and point 2 in section 4, by adding the required information in a top-level NOTES.md. Prioritize what they look at in section 5 (How we'll review it).

- does the plan cover all of what is looked at by the reviewers?

- add commit history, close the status-code hole and another question i have is: can you run code that checks the time when i say to build the plan and when the plan is finished building to use the difference as an estimate of the time it took?

- what happens if there are more than 2 billion notes?

# Questions

- why JavaScript and not TypeScript? i guess it wasn't worth it for a task, but i was thinking of this in a couple of places where you have to read all the code to know the type.

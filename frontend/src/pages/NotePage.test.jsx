import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import NotePage from './NotePage.jsx';
import { ToastProvider } from '../toast.jsx';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

const note = (overrides = {}) => ({
  id: 33,
  title: 'Plani i tremujorit të katërt',
  body: '## Plani\n- Lansimi i aplikacionit për Windows',
  meeting_at: '2026-11-14T08:00:00.000Z',
  duration_sec: 3660,
  updated_at: '2026-11-14T10:00:00.000Z',
  owned: false,
  owner_name: 'Besnik Hoxha',
  share_count: 0,
  ...overrides,
});

function renderNote(path = '/u/1/notes/33') {
  const router = createMemoryRouter(
    [
      { path: '/u/:userId/notes/:noteId', element: <NotePage /> },
      { path: '/u/:userId/notes', element: <p>Lista e shënimeve</p> },
    ],
    { initialEntries: [path] },
  );
  return render(
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>,
  );
}

describe('NotePage', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows a note shared with me as read-only with a banner and no edit controls', async () => {
    fetch.mockResolvedValue(json({ success: true, note: note() }));
    renderNote();

    expect(await screen.findByRole('heading', { name: 'Plani i tremujorit të katërt' })).toBeInTheDocument();
    expect(screen.getByText(/Ndarë nga/)).toHaveTextContent('Besnik Hoxha');
    expect(screen.getByText(/Vetëm për lexim/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Ruaj' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Hidhe në kosh' })).toBeNull();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('shows the server message next to the title field when saving an empty title', async () => {
    const user = userEvent.setup();
    fetch.mockImplementation(async (url, init) => {
      if (init?.method === 'PATCH') {
        return json(
          {
            success: false,
            message: 'Titulli nuk mund të jetë bosh.',
            errors: { title: 'Titulli nuk mund të jetë bosh.' },
          },
          400,
        );
      }
      return json({ success: true, note: note({ owned: true, owner_name: 'Arta Krasniqi' }) });
    });
    renderNote();

    const title = await screen.findByRole('textbox', { name: 'Titulli' });
    await user.clear(title);
    await user.click(screen.getByRole('button', { name: 'Ruaj' }));

    expect(await screen.findByText('Titulli nuk mund të jetë bosh.')).toBeInTheDocument();
    const patch = fetch.mock.calls.find(([, init]) => init?.method === 'PATCH');
    expect(patch[1].headers['X-User-Id']).toBe('1');
  });

  it('asks before leaving a note with unsaved changes, and stays when asked to', async () => {
    const user = userEvent.setup();
    fetch.mockResolvedValue(json({ success: true, note: note({ owned: true, owner_name: 'Arta Krasniqi' }) }));
    renderNote();

    await user.type(await screen.findByRole('textbox', { name: 'Titulli' }), ' (draft)');
    await user.click(screen.getByRole('link', { name: '← Shënimet e mia' }));

    expect(await screen.findByText('Keni ndryshime të paruajtura.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Qëndro' }));
    expect(screen.queryByText('Keni ndryshime të paruajtura.')).toBeNull();
    expect(screen.getByRole('textbox', { name: 'Titulli' })).toHaveValue('Plani i tremujorit të katërt (draft)');
  });
});

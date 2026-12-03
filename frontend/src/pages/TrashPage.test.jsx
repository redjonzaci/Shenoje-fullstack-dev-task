import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import TrashPage from './TrashPage.jsx';
import { ToastProvider } from '../toast.jsx';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

const trashed = [{ id: 9, title: 'Analiza e incidentit: hyrja në llogari', trashed_at: '2026-10-09T19:44:00.000Z' }];

function renderTrash() {
  const router = createMemoryRouter([{ path: '/u/:userId/trash', element: <TrashPage /> }], {
    initialEntries: ['/u/4/trash'],
  });
  return render(
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>,
  );
}

describe('TrashPage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url, init) => {
        if (init?.method === 'DELETE') return json({ success: true });
        return json({ success: true, notes: trashed });
      }),
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('deletes a note permanently only after the second click', async () => {
    const user = userEvent.setup();
    renderTrash();

    await user.click(await screen.findByRole('button', { name: 'Fshi përgjithmonë' }));
    expect(screen.getByRole('button', { name: 'Konfirmo fshirjen' })).toBeInTheDocument();
    expect(fetch.mock.calls.some(([, init]) => init?.method === 'DELETE')).toBe(false);

    await user.click(screen.getByRole('button', { name: 'Konfirmo fshirjen' }));
    const deleteCall = fetch.mock.calls.find(([, init]) => init?.method === 'DELETE');
    expect(deleteCall[0]).toBe('/api/trash/9');
    expect(deleteCall[1].headers['X-User-Id']).toBe('4');
  });

  it('shows the empty state when the trash has nothing in it', async () => {
    fetch.mockResolvedValue(json({ success: true, notes: [] }));
    renderTrash();

    expect(await screen.findByText('Koshi është bosh')).toBeInTheDocument();
  });
});

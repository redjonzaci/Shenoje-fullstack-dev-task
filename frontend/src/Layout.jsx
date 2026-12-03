import { useCallback, useEffect, useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { api } from './api.js';
import { useLoad } from './useLoad.js';
import { ShellContext } from './shell.js';
import { ErrorState, Skeleton } from './components/ui.jsx';

const SECTIONS = [
  { to: 'notes', label: 'Shënimet e mia', key: 'own' },
  { to: 'shared', label: 'Të ndara me mua', key: 'shared' },
  { to: 'trash', label: 'Koshi', key: 'trash' },
];

function NavLinks({ userId, counts, className }) {
  return (
    <nav className={className} aria-label="Navigimi">
      {SECTIONS.map((s) => (
        <NavLink
          key={s.to}
          to={`/u/${userId}/${s.to}`}
          className={({ isActive }) =>
            `flex items-center justify-between gap-2 whitespace-nowrap rounded-md px-2.5 py-1.5 text-sm ${
              isActive ? 'bg-brand-50 font-medium text-brand-700' : 'text-slate-600 hover:bg-slate-100'
            }`
          }
        >
          <span>{s.label}</span>
          <span className="text-xs">{counts ? counts[s.key] : '–'}</span>
        </NavLink>
      ))}
    </nav>
  );
}

function UserPicker({ users, userId, onChange, className }) {
  return (
    <select
      aria-label="Përdoruesi"
      value={userId}
      onChange={(e) => onChange(e.target.value)}
      className={`rounded-md border border-slate-200 bg-white px-2 py-1.5 text-sm ${className}`}
    >
      {users.map((u) => (
        <option key={u.id} value={u.id}>
          {u.name}
        </option>
      ))}
    </select>
  );
}

export default function Layout() {
  const { userId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const users = useLoad(() => api('/users'), []);

  // Counts are stored with the user they belong to, so a switch never shows the old user's numbers.
  const [countsState, setCountsState] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const refreshCounts = useCallback(() => setReloadKey((k) => k + 1), []);

  useEffect(() => {
    let active = true;
    Promise.all([api('/notes', { userId }), api('/notes/shared', { userId }), api('/trash', { userId })])
      .then(([own, shared, trash]) => {
        if (active) {
          setCountsState({
            userId,
            own: own.notes.length,
            shared: shared.notes.length,
            trash: trash.notes.length,
          });
        }
      })
      .catch(() => active && setCountsState({ userId, failed: true }));
    return () => {
      active = false;
    };
  }, [userId, reloadKey]);

  const counts = countsState?.userId === userId && !countsState.failed ? countsState : null;
  const shell = useMemo(() => ({ refreshCounts }), [refreshCounts]);

  if (users.status === 'loading') {
    return (
      <div className="space-y-3 p-6">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-80" />
      </div>
    );
  }
  if (users.status === 'error') {
    return (
      <div className="p-6">
        <ErrorState message={users.error.message} onRetry={users.reload} />
      </div>
    );
  }
  const known = users.data.some((u) => String(u.id) === String(userId));
  if (!known) {
    return (
      <div className="p-6">
        <ErrorState message="Përdoruesi nuk u gjet." />
      </div>
    );
  }

  // Keep the current section when switching user. A note belongs to one user, so drop to the list.
  function switchUser(nextId) {
    const rest = location.pathname.replace(/^\/u\/[^/]+/, '').replace(/^\/notes\/[^/]+$/, '/notes');
    navigate(`/u/${nextId}${rest}`);
  }

  return (
    <ShellContext.Provider value={shell}>
      <div className="min-h-screen md:flex">
        <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-slate-50 md:sticky md:top-0 md:flex md:h-screen">
          <div className="px-5 pt-5 pb-4 text-base font-semibold">Shënime Takimesh</div>
          <NavLinks userId={userId} counts={counts} className="space-y-0.5 px-3" />
          <div className="mt-auto border-t border-slate-200 p-3">
            <label htmlFor="user-picker-desktop" className="mb-1 block text-xs text-slate-500">
              Përdoruesi
            </label>
            <UserPicker
              users={users.data}
              userId={userId}
              onChange={switchUser}
              className="w-full"
            />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="space-y-2 border-b border-slate-200 bg-slate-50 px-4 py-3 md:hidden">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold">Shënime Takimesh</span>
              <UserPicker users={users.data} userId={userId} onChange={switchUser} className="max-w-40" />
            </div>
            <NavLinks userId={userId} counts={counts} className="flex gap-1 overflow-x-auto" />
          </header>
          <main className="min-w-0 flex-1">
            <Outlet />
          </main>
        </div>
      </div>
    </ShellContext.Provider>
  );
}

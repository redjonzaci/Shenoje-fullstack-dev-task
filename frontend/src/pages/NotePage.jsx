import { useEffect, useRef, useState } from 'react';
import { Link, useBlocker, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useLoad } from '../useLoad.js';
import { useShell } from '../shell.js';
import { useToast } from '../toast.jsx';
import Markdown from '../components/Markdown.jsx';
import { EmptyState, ErrorState, Skeleton } from '../components/ui.jsx';
import { formatDate, formatNoteMeta } from '../format.js';

export default function NotePage() {
  const { userId, noteId } = useParams();
  const load = useLoad(() => api(`/notes/${noteId}`, { userId }).then((d) => d.note), [userId, noteId]);

  if (load.status === 'loading') {
    return (
      <div className="space-y-3 p-4 md:p-6">
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (load.status === 'error') {
    if (load.error.status === 404) {
      return (
        <div className="p-4 md:p-6">
          <EmptyState title="Shënimi nuk u gjet." text="Ky shënim nuk ekziston, nuk është ndarë me ju, ose është në kosh.">
            <Link to={`/u/${userId}/notes`} className="text-sm text-brand-700 underline">
              Kthehu te shënimet
            </Link>
          </EmptyState>
        </div>
      );
    }
    return (
      <div className="p-4 md:p-6">
        <ErrorState message={load.error.message} onRetry={load.reload} />
      </div>
    );
  }

  // Keyed on updated_at so a reload starts from the server's version.
  return <NoteView key={`${load.data.id}-${load.data.updated_at}`} userId={userId} initial={load.data} />;
}

function NoteView({ userId, initial }) {
  const navigate = useNavigate();
  const toast = useToast();
  const { refreshCounts } = useShell();

  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState({ title: initial.title, body: initial.body });
  const [tab, setTab] = useState('write');
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [trashing, setTrashing] = useState(false);

  const owned = saved.owned;
  const dirty = Boolean(owned && (draft.title !== saved.title || draft.body !== saved.body));

  // Warn before leaving with unsaved changes: in-app navigation (blocker) and closing the tab.
  const dirtyRef = useRef(dirty);
  useEffect(() => {
    dirtyRef.current = dirty;
  }, [dirty]);
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => dirtyRef.current && currentLocation.pathname !== nextLocation.pathname,
  );
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  async function save(event) {
    event.preventDefault();
    setSaving(true);
    setFieldErrors({});
    try {
      const data = await api(`/notes/${saved.id}`, {
        userId,
        method: 'PATCH',
        body: { title: draft.title, body: draft.body },
      });
      setSaved(data.note);
      setDraft({ title: data.note.title, body: data.note.body });
      toast.success('Shënimi u ruajt.');
    } catch (err) {
      if (err.errors) setFieldErrors(err.errors);
      else toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function moveToTrash() {
    setTrashing(true);
    try {
      await api(`/notes/${saved.id}`, { userId, method: 'DELETE' });
      dirtyRef.current = false; // leaving on purpose; don't ask about the draft
      toast.success('Shënimi u hodh në kosh.');
      refreshCounts();
      navigate(`/u/${userId}/notes`);
    } catch (err) {
      toast.error(err.message);
      setTrashing(false);
    }
  }

  const backTo = owned ? `/u/${userId}/notes` : `/u/${userId}/shared`;
  const backLabel = owned ? '← Shënimet e mia' : '← Të ndara me mua';

  const blockerDialog = blocker.state === 'blocked' && (
    <div
      role="alertdialog"
      aria-labelledby="unsaved-title"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-xl bg-white p-5 shadow-lg ring-1 ring-slate-300"
    >
      <p id="unsaved-title" className="font-medium">
        Keni ndryshime të paruajtura.
      </p>
      <p className="mt-1 text-sm text-slate-500">Nëse dilni tani, ndryshimet do të humbasin.</p>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" onClick={blocker.reset} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm hover:bg-slate-50">
          Qëndro
        </button>
        <button type="button" onClick={blocker.proceed} className="rounded-lg px-3 py-1.5 text-sm text-red-600 hover:bg-red-50">
          Dil pa ruajtur
        </button>
      </div>
    </div>
  );

  if (!owned) {
    return (
      <div className="p-4 md:p-6">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-300">
          <header className="border-b border-slate-200 px-5 py-3 text-sm">
            <Link to={backTo} className="text-slate-500 hover:text-slate-800">
              {backLabel}
            </Link>
          </header>
          <div className="m-5 mb-0 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-amber-200">
            Ndarë nga <b className="font-medium">{saved.owner_name}</b> · Vetëm për lexim
          </div>
          <div className="space-y-3 p-5">
            <h1 className="text-lg font-semibold">{saved.title}</h1>
            <p className="text-xs text-slate-500">{formatNoteMeta(saved)}</p>
            <Markdown>{saved.body}</Markdown>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <div className="mx-auto max-w-3xl overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-300">
        <header className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-5 py-3 text-sm">
          <Link to={backTo} className="text-slate-500 hover:text-slate-800">
            {backLabel}
          </Link>
          <div className="ml-auto flex gap-2">
            <button
              type="button"
              onClick={moveToTrash}
              disabled={trashing || saving}
              className="rounded-lg px-3 py-1.5 text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              Hidhe në kosh
            </button>
            <button
              type="submit"
              form="note-form"
              disabled={!dirty || saving}
              className="rounded-lg bg-brand-600 px-3 py-1.5 font-medium text-white hover:bg-brand-700 disabled:opacity-50"
            >
              {saving ? 'Duke ruajtur…' : 'Ruaj'}
            </button>
          </div>
        </header>

        <form id="note-form" onSubmit={save} className="space-y-3 p-5">
          <div>
            <input
              aria-label="Titulli"
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              aria-invalid={Boolean(fieldErrors.title)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-lg font-semibold focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
            />
            {fieldErrors.title && <p className="mt-1 text-xs text-red-600">{fieldErrors.title}</p>}
          </div>

          <p className="text-xs text-slate-500">
            {formatNoteMeta(saved)} · Ndryshuar {formatDate(saved.updated_at)}
          </p>

          <div className="flex border-b border-slate-200 text-xs">
            <button
              type="button"
              aria-pressed={tab === 'write'}
              onClick={() => setTab('write')}
              className={`px-3 py-2 ${tab === 'write' ? 'border-b-2 border-brand-600 font-medium text-brand-700' : 'text-slate-500'}`}
            >
              Shkruaj
            </button>
            <button
              type="button"
              aria-pressed={tab === 'preview'}
              onClick={() => setTab('preview')}
              className={`px-3 py-2 ${tab === 'preview' ? 'border-b-2 border-brand-600 font-medium text-brand-700' : 'text-slate-500'}`}
            >
              Parapamje
            </button>
          </div>

          {tab === 'write' ? (
            <div>
              <textarea
                aria-label="Teksti i shënimit"
                value={draft.body}
                onChange={(e) => setDraft((d) => ({ ...d, body: e.target.value }))}
                aria-invalid={Boolean(fieldErrors.body)}
                className="h-80 w-full resize-y rounded-lg border border-slate-200 p-3 font-mono text-sm focus:border-brand-500 focus:outline-none"
              />
              {fieldErrors.body && <p className="mt-1 text-xs text-red-600">{fieldErrors.body}</p>}
            </div>
          ) : draft.body.trim() ? (
            <Markdown>{draft.body}</Markdown>
          ) : (
            <p className="text-sm text-slate-500">Nuk ka tekst për të shfaqur.</p>
          )}
        </form>
      </div>
      {blockerDialog}
    </div>
  );
}

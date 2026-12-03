import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useLoad } from '../useLoad.js';
import { useShell } from '../shell.js';
import { useToast } from '../toast.jsx';
import { CardSkeletons, EmptyState, ErrorState } from '../components/ui.jsx';
import { formatDate } from '../format.js';

const restoreUrl = (id) => `/trash/${id}/restore`;
const deleteUrl = (id) => `/trash/${id}`;

function restoredText(n) {
  return n === 1 ? 'Shënimi u rikthye.' : `U rikthyen ${n} shënime.`;
}
function deletedText(n) {
  return n === 1 ? 'Shënimi u fshi përgjithmonë.' : `U fshinë përgjithmonë ${n} shënime.`;
}

export default function TrashPage() {
  const { userId } = useParams();
  const toast = useToast();
  const { refreshCounts } = useShell();
  const list = useLoad(() => api('/trash', { userId }).then((d) => d.notes), [userId]);

  const [selected, setSelected] = useState(() => new Set());
  const [confirmId, setConfirmId] = useState(null); // row whose "Fshi përgjithmonë" was clicked once
  const [batchConfirm, setBatchConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  const notes = list.data ?? [];

  // A reload can remove rows, so forget selections and pending confirmations.
  useEffect(() => {
    setSelected(new Set());
    setConfirmId(null);
    setBatchConfirm(false);
  }, [list.data]);

  // Runs one request per id, in order. Stops at the first error and reports how far it got.
  async function run(ids, action, done) {
    setBusy(true);
    let count = 0;
    try {
      for (const id of ids) {
        if (action === 'restore') await api(restoreUrl(id), { userId, method: 'POST' });
        else await api(deleteUrl(id), { userId, method: 'DELETE' });
        count += 1;
      }
      toast.success(done(count));
    } catch (err) {
      toast.error(count ? `${done(count)} ${err.message}` : err.message);
    } finally {
      setBusy(false);
      setConfirmId(null);
      setBatchConfirm(false);
      setSelected(new Set());
      list.reload();
      refreshCounts();
    }
  }

  function toggle(id) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setBatchConfirm(false);
  }

  const chosen = [...selected];
  const allChosen = notes.length > 0 && chosen.length === notes.length;

  return (
    <section className="p-4 md:p-6">
      <div className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-300">
        <header className="border-b border-slate-200 px-6 py-4">
          <h1 className="text-lg font-semibold">Koshi</h1>
          <p className="text-sm text-slate-500">
            Shënimet në kosh nuk shihen nga askush, as nga ata me të cilët i keni ndarë.
          </p>
        </header>

        {list.status === 'loading' && (
          <div className="p-6">
            <CardSkeletons count={2} />
          </div>
        )}

        {list.status === 'error' && (
          <div className="p-6">
            <ErrorState message={list.error.message} onRetry={list.reload} />
          </div>
        )}

        {list.status === 'ready' && notes.length === 0 && (
          <div className="p-6">
            <EmptyState title="Koshi është bosh" text="Shënimet që hidhni në kosh shfaqen këtu." />
          </div>
        )}

        {list.status === 'ready' && notes.length > 0 && (
          <>
            <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-6 py-3 text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  checked={allChosen}
                  onChange={() => setSelected(allChosen ? new Set() : new Set(notes.map((n) => n.id)))}
                />
                Zgjidh të gjitha
              </label>
              {chosen.length > 0 && (
                <div className="ml-auto flex flex-wrap items-center gap-2">
                  <span className="text-slate-500">{chosen.length} të zgjedhura</span>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => run(chosen, 'restore', restoredText)}
                    className="rounded-md border border-slate-200 px-3 py-1 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Rikthe të zgjedhurat
                  </button>
                  {batchConfirm ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => run(chosen, 'delete', deletedText)}
                      className="rounded-md bg-red-600 px-3 py-1 font-medium text-white disabled:opacity-50"
                    >
                      Konfirmo fshirjen
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setBatchConfirm(true)}
                      className="rounded-md px-3 py-1 text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      Fshi përgjithmonë
                    </button>
                  )}
                </div>
              )}
            </div>

            <ul className="divide-y divide-slate-100 text-sm">
              {notes.map((n) => (
                <li
                  key={n.id}
                  className={`flex flex-wrap items-center gap-3 px-6 py-3 ${confirmId === n.id ? 'bg-red-50/50' : ''}`}
                >
                  <input
                    type="checkbox"
                    aria-label={`Zgjidh ${n.title}`}
                    checked={selected.has(n.id)}
                    onChange={() => toggle(n.id)}
                  />
                  <div className="mr-auto min-w-0">
                    <p className="font-medium">{n.title}</p>
                    <p className="text-xs text-slate-500">Hedhur në kosh më {formatDate(n.trashed_at)}</p>
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => run([n.id], 'restore', restoredText)}
                    className="rounded-md border border-slate-200 px-3 py-1 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Rikthe
                  </button>
                  {confirmId === n.id ? (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => run([n.id], 'delete', deletedText)}
                      className="rounded-md bg-red-600 px-3 py-1 font-medium text-white disabled:opacity-50"
                    >
                      Konfirmo fshirjen
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => setConfirmId(n.id)}
                      className="rounded-md px-3 py-1 text-red-600 hover:bg-red-50 disabled:opacity-50"
                    >
                      Fshi përgjithmonë
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}

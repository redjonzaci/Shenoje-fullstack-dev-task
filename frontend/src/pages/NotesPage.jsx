import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useLoad } from '../useLoad.js';
import { CardSkeletons, EmptyState, ErrorState } from '../components/ui.jsx';
import { formatListMeta, plainText } from '../format.js';

const EMPTY = {
  own: { title: 'Nuk keni shënime ende.', text: 'Shënimet e reja krijohen nga aplikacioni i regjistrimit.' },
  shared: { title: 'Asnjë shënim nuk është ndarë me ju.', text: 'Kur dikush ndan një shënim me ju, do ta shihni këtu.' },
};

export default function NotesPage({ mode }) {
  const { userId } = useParams();
  const [query, setQuery] = useState('');
  const shared = mode === 'shared';
  const list = useLoad(
    () => api(shared ? '/notes/shared' : '/notes', { userId }).then((d) => d.notes),
    [mode, userId],
  );

  const needle = query.trim().toLocaleLowerCase('sq');
  const visible = (list.data ?? []).filter((n) => n.title.toLocaleLowerCase('sq').includes(needle));

  return (
    <section className="p-4 md:p-6">
      <header className="flex flex-wrap items-center gap-3 pb-4">
        <h1 className="mr-auto text-lg font-semibold">{shared ? 'Të ndara me mua' : 'Shënimet e mia'}</h1>
        <input
          type="search"
          aria-label="Kërko sipas titullit"
          placeholder="Kërko sipas titullit…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-64 max-w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 focus:outline-none"
        />
      </header>

      {list.status === 'loading' && <CardSkeletons />}

      {list.status === 'error' && <ErrorState message={list.error.message} onRetry={list.reload} />}

      {list.status === 'ready' && list.data.length === 0 && <EmptyState {...EMPTY[mode]} />}

      {list.status === 'ready' && list.data.length > 0 && visible.length === 0 && (
        <p className="text-sm text-slate-500">Asnjë shënim nuk përputhet me kërkimin.</p>
      )}

      {list.status === 'ready' && visible.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((n) => (
            <li key={n.id}>
              <Link
                to={`/u/${userId}/notes/${n.id}`}
                className="block h-full rounded-lg border border-slate-200 bg-white p-4 hover:border-brand-500 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-medium text-slate-900">{n.title}</h2>
                  {shared ? (
                    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                      Ndarë nga {n.owner_name}
                    </span>
                  ) : (
                    n.share_count > 0 && (
                      <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                        E ndarë me {n.share_count}
                      </span>
                    )
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500">{formatListMeta(n)}</p>
                <p className="mt-3 line-clamp-2 text-sm text-slate-600">{plainText(n.excerpt)}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

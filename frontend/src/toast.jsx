import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ToastContext = createContext({ success: () => {}, error: () => {} });
export const useToast = () => useContext(ToastContext);

let nextId = 0;
const LIFETIME_MS = 5000;

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);

  const remove = useCallback((id) => setItems((list) => list.filter((t) => t.id !== id)), []);

  const push = useCallback(
    (message, tone) => {
      const id = ++nextId;
      setItems((list) => [...list, { id, message, tone }]);
      setTimeout(() => remove(id), LIFETIME_MS);
    },
    [remove],
  );

  const value = useMemo(
    () => ({ success: (message) => push(message, 'success'), error: (message) => push(message, 'error') }),
    [push],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-center gap-2 md:inset-x-auto md:right-4 md:items-end">
        {items.map((t) => (
          <div
            key={t.id}
            role={t.tone === 'error' ? 'alert' : 'status'}
            className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
          >
            <span className={`mt-1.5 size-2 shrink-0 rounded-full ${t.tone === 'error' ? 'bg-red-400' : 'bg-emerald-400'}`} />
            <p className="mr-auto">{t.message}</p>
            <button type="button" onClick={() => remove(t.id)} className="text-slate-400 hover:text-white" aria-label="Mbyll njoftimin">
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

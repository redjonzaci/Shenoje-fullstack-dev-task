import { useEffect, useState } from 'react';

// Starter screen: proves the frontend, backend and database are wired up.
// Replace it with your app.
export default function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then(setHealth)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <main className="mx-auto max-w-xl p-10">
      <h1 className="text-2xl font-semibold">Shënime Takimesh</h1>
      <p className="mt-2 text-slate-600">Starter is running. Read the README, then build the app.</p>
      <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4 text-sm">
        {error && <span className="text-red-600">API not reachable: {error}</span>}
        {!error && !health && <span className="text-slate-500">Checking API…</span>}
        {health && (
          <span className="text-emerald-700">
            API and database OK: {health.notes} notes seeded.
          </span>
        )}
      </div>
    </main>
  );
}

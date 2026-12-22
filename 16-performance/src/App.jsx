import { lazy, Suspense, useState } from 'react';

// Each lab is its own file, downloaded the first time it is opened.
const LABS = {
  Wasted: lazy(() => import('./lab/Wasted.jsx')),
  Colocated: lazy(() => import('./lab/Colocated.jsx')),
  Memoized: lazy(() => import('./lab/Memoized.jsx')),
  Virtualized: lazy(() => import('./lab/Virtualized.jsx')),
};

export default function App() {
  const [name, setName] = useState('Wasted');
  const Lab = LABS[name];

  return (
    <main>
      <h1>Performance Lab</h1>
      <nav>
        {Object.keys(LABS).map((key) => (
          <button key={key} type="button" aria-pressed={key === name} onClick={() => setName(key)}>
            {key}
          </button>
        ))}
      </nav>
      <Suspense fallback={<p role="status">Loading…</p>}>
        <Lab />
      </Suspense>
    </main>
  );
}

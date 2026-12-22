import { memo, useDeferredValue, useState } from 'react';

const WORDS = Array.from({ length: 200 }, (_, index) => `result ${index}`);

function SlowRow({ word }) {
  const start = performance.now();
  while (performance.now() - start < 1) {
    // Pretend this row is expensive: block for 1 ms.
  }
  return <li>{word}</li>;
}

// memo matters: it lets React skip this list while `query` has not changed yet.
const Results = memo(function Results({ query }) {
  return (
    <ul className="results">
      {WORDS.filter((word) => word.includes(query)).map((word) => (
        <SlowRow key={word} word={word} />
      ))}
    </ul>
  );
});

export default function Search() {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  return (
    <section>
      <h2>2. useDeferredValue</h2>
      <label>
        Search <input value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        <Results query={deferredQuery} />
      </div>
    </section>
  );
}

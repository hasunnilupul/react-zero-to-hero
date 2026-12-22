import { useState, useTransition } from 'react';

function SlowPanel() {
  const start = performance.now();
  while (performance.now() - start < 5) {
    // Each of the 100 pieces blocks for 5 ms.
  }
  return <span>▪</span>;
}

const PANELS = {
  Quick: () => <p>This one is instant.</p>,
  Slow: () => <p>{Array.from({ length: 100 }, (_, index) => <SlowPanel key={index} />)}</p>,
};

export default function Tabs() {
  const [tab, setTab] = useState('Quick');
  const [isPending, startTransition] = useTransition();
  const Panel = PANELS[tab];

  return (
    <section>
      <h2>3. useTransition</h2>
      {Object.keys(PANELS).map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={name === tab}
          onClick={() => startTransition(() => setTab(name))}
        >
          {name}
        </button>
      ))}
      {isPending && <span role="status"> Rendering…</span>}
      <Panel />
    </section>
  );
}

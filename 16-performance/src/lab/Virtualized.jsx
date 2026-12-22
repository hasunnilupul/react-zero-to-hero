import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';
import { countRender } from '../countRender.js';
import { makeItems } from '../data.js';

const items = makeItems(100_000);

export default function Virtualized() {
  const scrollRef = useRef(null);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 32,
    overscan: 5,
  });
  countRender('Virtualized list');

  return (
    <section>
      <h2>4. Virtualized: 100,000 rows</h2>
      <div ref={scrollRef} className="list" data-testid="virtual">
        <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
          {virtualizer.getVirtualItems().map((row) => (
            <div
              key={row.key}
              className="virtual-row"
              style={{ height: row.size, transform: `translateY(${row.start}px)` }}
            >
              {items[row.index].name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

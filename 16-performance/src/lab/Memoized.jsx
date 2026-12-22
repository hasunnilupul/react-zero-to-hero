import { memo, useCallback, useState } from 'react';
import { countRender } from '../countRender.js';
import { makeItems } from '../data.js';

const items = makeItems(3000);

const Row = memo(function Row({ item, isSelected, onSelect }) {
  countRender('Memoized row');
  return (
    <li>
      <button type="button" aria-pressed={isSelected} onClick={() => onSelect(item.id)}>
        {item.name}
      </button>
    </li>
  );
});

// The list really does depend on this state, so memo lets unchanged rows skip.
export default function Memoized() {
  const [selectedId, setSelectedId] = useState(null);
  const handleSelect = useCallback((id) => setSelectedId(id), []);

  return (
    <section>
      <h2>3. Memoized rows</h2>
      <ul className="list">
        {items.map((item) => (
          <Row
            key={item.id}
            item={item}
            isSelected={item.id === selectedId}
            onSelect={handleSelect}
          />
        ))}
      </ul>
    </section>
  );
}

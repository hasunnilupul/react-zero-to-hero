import { useState } from 'react';
import { countRender } from '../countRender.js';
import { makeItems } from '../data.js';

const items = makeItems(3000);

function Row({ item }) {
  countRender('Wasted row');
  return <li>{item.name}</li>;
}

// Typing changes `text`, so this whole component renders, and so does every row.
export default function Wasted() {
  const [text, setText] = useState('');
  return (
    <section>
      <h2>1. Wasted renders</h2>
      <label>
        Note <input value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <ul className="list">{items.map((item) => <Row key={item.id} item={item} />)}</ul>
    </section>
  );
}

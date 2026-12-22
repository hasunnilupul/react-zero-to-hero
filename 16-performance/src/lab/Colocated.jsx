import { useState } from 'react';
import { countRender } from '../countRender.js';
import { makeItems } from '../data.js';

const items = makeItems(3000);

function Row({ item }) {
  countRender('Colocated row');
  return <li>{item.name}</li>;
}

// The state moved into the only component that uses it. No memo needed.
function Note() {
  const [text, setText] = useState('');
  return (
    <label>
      Note <input value={text} onChange={(event) => setText(event.target.value)} />
    </label>
  );
}

export default function Colocated() {
  return (
    <section>
      <h2>2. State colocated</h2>
      <Note />
      <ul className="list">{items.map((item) => <Row key={item.id} item={item} />)}</ul>
    </section>
  );
}

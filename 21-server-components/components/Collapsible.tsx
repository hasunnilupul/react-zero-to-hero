'use client';

import { type ReactNode, useState } from 'react';

// A Client Component with Server Components inside: they arrive as `children`, already rendered.
export default function Collapsible({ title, children }: { title: string; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'Hide' : 'Show'} {title}
      </button>
      <div hidden={!isOpen}>{children}</div>
    </section>
  );
}

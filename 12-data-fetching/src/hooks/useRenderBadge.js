import { useEffect } from 'react';

// Dev-only helper: writes how many times a component has rendered onto its DOM
// node as data-renders. CSS shows it as a small badge.
export function useRenderBadge(ref) {
  useEffect(() => {
    const node = ref.current;
    if (node) node.dataset.renders = String(Number(node.dataset.renders ?? 0) + 1);
  }); // no dependency array on purpose: run after every render
}

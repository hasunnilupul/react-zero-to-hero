import { useState } from 'react';

// A render prop: the component owns the behavior, the caller decides the output.
export default function MouseTracker({ children }) {
  const [point, setPoint] = useState({ x: 0, y: 0 });

  function handlePointerMove(event) {
    const box = event.currentTarget.getBoundingClientRect();
    setPoint({ x: Math.round(event.clientX - box.left), y: Math.round(event.clientY - box.top) });
  }

  return (
    <div className="tracker" onPointerMove={handlePointerMove}>
      {children(point)}
    </div>
  );
}

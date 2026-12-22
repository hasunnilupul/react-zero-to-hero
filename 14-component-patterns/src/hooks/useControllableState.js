import { useState } from 'react';

// Supports both APIs. Pass `value` and the parent is in charge (controlled).
// Leave it out and the component keeps its own state (uncontrolled).
export function useControllableState({ value, defaultValue, onChange }) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  function setValue(next) {
    if (Object.is(next, current)) return;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  }

  return [current, setValue];
}

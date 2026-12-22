import { act, renderHook } from '@testing-library/react';
import { expect, test } from 'vitest';
import { useToggle } from './useToggle.ts';

test('useToggle flips its value', () => {
  const { result } = renderHook(() => useToggle());
  expect(result.current[0]).toBe(false);

  act(() => result.current[1]());
  expect(result.current[0]).toBe(true);
});

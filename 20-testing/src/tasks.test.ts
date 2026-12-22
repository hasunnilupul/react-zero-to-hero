import { expect, test } from 'vitest';
import { summarize, type Task } from './tasks.ts';

const task = (completed: boolean): Task => ({ id: crypto.randomUUID(), title: 'x', completed });

test.each([
  { tasks: [], expected: 'No tasks yet' },
  { tasks: [task(true)], expected: 'All done' },
  { tasks: [task(false)], expected: '1 task left' },
  { tasks: [task(false), task(false), task(true)], expected: '2 tasks left' },
])('summarize says "$expected"', ({ tasks, expected }) => {
  expect(summarize(tasks)).toBe(expected);
});

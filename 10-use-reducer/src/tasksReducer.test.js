import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initialState, tasksReducer } from './tasksReducer.js';

const task = (id, text, completed = false) => ({ id, text, completed });

// Freeze everything so any accidental mutation throws instead of passing quietly.
function freeze(state) {
  Object.freeze(state.tasks.forEach(Object.freeze));
  Object.freeze(state.tasks);
  return Object.freeze(state);
}

const sample = () =>
  freeze({ tasks: [task('a', 'Write'), task('b', 'Review'), task('c', 'Ship')], lastDeleted: null });

test('added appends a task', () => {
  const next = tasksReducer(initialState, { type: 'added', task: task('a', 'Write') });
  assert.deepEqual(next.tasks, [task('a', 'Write')]);
});

test('toggled flips one task and leaves the others as the same objects', () => {
  const state = sample();
  const next = tasksReducer(state, { type: 'toggled', id: 'b' });
  assert.equal(next.tasks[1].completed, true);
  assert.equal(next.tasks[0], state.tasks[0]);
  assert.equal(next.tasks[2], state.tasks[2]);
});

test('edited changes the text', () => {
  const next = tasksReducer(sample(), { type: 'edited', id: 'c', text: 'Ship it' });
  assert.equal(next.tasks[2].text, 'Ship it');
});

test('deleted removes the task and remembers it', () => {
  const next = tasksReducer(sample(), { type: 'deleted', id: 'b' });
  assert.deepEqual(next.tasks.map((t) => t.id), ['a', 'c']);
  assert.deepEqual(next.lastDeleted, { task: task('b', 'Review'), index: 1 });
});

test('deleted with an unknown id returns the very same state', () => {
  const state = sample();
  assert.equal(tasksReducer(state, { type: 'deleted', id: 'nope' }), state);
});

test('deletionUndone puts the task back where it was', () => {
  const afterDelete = tasksReducer(sample(), { type: 'deleted', id: 'b' });
  const restored = tasksReducer(freeze(afterDelete), { type: 'deletionUndone' });
  assert.deepEqual(restored.tasks.map((t) => t.id), ['a', 'b', 'c']);
  assert.equal(restored.lastDeleted, null);
});

test('deletionUndone with nothing to undo returns the same state', () => {
  const state = sample();
  assert.equal(tasksReducer(state, { type: 'deletionUndone' }), state);
});

test('completedCleared keeps only unfinished tasks', () => {
  const state = freeze({ tasks: [task('a', 'x', true), task('b', 'y')], lastDeleted: null });
  assert.deepEqual(tasksReducer(state, { type: 'completedCleared' }).tasks, [task('b', 'y')]);
});

test('an unknown action throws', () => {
  assert.throws(() => tasksReducer(sample(), { type: 'toggle' }), /Unknown action type: toggle/);
});

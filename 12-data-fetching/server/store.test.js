import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createStore } from './store.js';

test('starts with the seed tasks', () => {
  assert.equal(createStore().list().length, 3);
});

test('add appends a task that is not completed', () => {
  const store = createStore();
  const task = store.add('Buy milk');
  assert.equal(task.completed, false);
  assert.equal(store.list().at(-1).id, task.id);
  assert.equal(store.get(task.id).text, 'Buy milk');
});

test('update changes only the fields it is given', () => {
  const store = createStore();
  const { id, text } = store.list()[1];
  assert.equal(store.update(id, { completed: true }).completed, true);
  assert.equal(store.get(id).text, text);
});

test('update ignores fields of the wrong type', () => {
  const store = createStore();
  const { id, text } = store.list()[0];
  store.update(id, { text: 42, completed: 'yes' });
  assert.equal(store.get(id).text, text);
});

test('update and get return null for an unknown id', () => {
  const store = createStore();
  assert.equal(store.update('nope', { completed: true }), null);
  assert.equal(store.get('nope'), null);
});

test('remove deletes the task and reports whether it existed', () => {
  const store = createStore();
  const { id } = store.list()[0];
  assert.equal(store.remove(id), true);
  assert.equal(store.get(id), null);
  assert.equal(store.remove(id), false);
});

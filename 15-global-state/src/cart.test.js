import assert from 'node:assert/strict';
import { test } from 'node:test';
import { configureStore } from '@reduxjs/toolkit';
import { cartCount, cartTotal } from './products.js';
import reducer, { added, checkout, removed } from './redux/cartSlice.js';

const run = (...actions) => actions.reduce(reducer, undefined);

test('derived values come from the items', () => {
  assert.equal(cartCount({ mug: 2, cap: 1 }), 3);
  assert.equal(cartTotal({ mug: 2, cap: 1 }), 42);
});

test('added counts up and removed clears the line', () => {
  assert.deepEqual(run(added('mug'), added('mug'), added('cap')).items, { mug: 2, cap: 1 });
  assert.deepEqual(run(added('mug'), removed('mug')).items, {});
});

test('checkout empties the cart, or keeps it and reports the error', async () => {
  const store = configureStore({ reducer: { cart: reducer } });
  store.dispatch(added('mug'));
  await store.dispatch(checkout());
  assert.deepEqual(store.getState().cart, { items: {}, status: 'done', error: null });

  for (let i = 0; i < 6; i += 1) store.dispatch(added('mug'));
  await store.dispatch(checkout());
  assert.equal(store.getState().cart.status, 'error');
  assert.equal(store.getState().cart.items.mug, 6);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isIdList, toggleId } from './favorites.js';

test('toggleId adds a missing id and removes a present one', () => {
  assert.deepEqual(toggleId([1], 2), [1, 2]);
  assert.deepEqual(toggleId([1, 2], 1), [2]);
});

test('toggleId does not change the array it is given', () => {
  const ids = [1];
  toggleId(ids, 2);
  assert.deepEqual(ids, [1]);
});

test('isIdList rejects anything that is not a list of integers', () => {
  assert.equal(isIdList([1, 2]), true);
  assert.equal(isIdList([]), true);
  assert.equal(isIdList(['1']), false);
  assert.equal(isIdList({ 0: 1 }), false);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterIdFromParams } from './filters.js';

const params = (query) => new URLSearchParams(query);

test('a missing filter means all', () => {
  assert.equal(filterIdFromParams(params('')), 'all');
});

test('known filters are accepted', () => {
  assert.equal(filterIdFromParams(params('filter=active')), 'active');
  assert.equal(filterIdFromParams(params('filter=completed')), 'completed');
});

test('an unknown filter falls back to all', () => {
  assert.equal(filterIdFromParams(params('filter=banana')), 'all');
  assert.equal(filterIdFromParams(params('filter=')), 'all');
});

test('other params are ignored', () => {
  assert.equal(filterIdFromParams(params('q=milk&filter=active')), 'active');
});

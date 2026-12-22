import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HttpError, shouldRetry } from './http.js';

test('a 404 is never retried', () => {
  assert.equal(shouldRetry(0, new HttpError(404)), false);
});

test('429, 5xx and network errors are retried up to three times', () => {
  for (const error of [new HttpError(429), new HttpError(503), new TypeError('Failed to fetch')]) {
    assert.equal(shouldRetry(0, error), true);
    assert.equal(shouldRetry(2, error), true);
    assert.equal(shouldRetry(3, error), false);
  }
});

import assert from 'node:assert/strict';
import { afterEach, mock, test } from 'node:test';
import { fetchShowPage } from './api.js';

const answerWith = (status) =>
  mock.method(globalThis, 'fetch', async () => new Response('{}', { status }));

afterEach(() => mock.restoreAll());

test('a 404 after the first page is the end of the list', async () => {
  answerWith(404);
  assert.deepEqual(await fetchShowPage(7), []);
});

test('a 404 on the first page is an error, such as a typo in the path', async () => {
  answerWith(404);
  await assert.rejects(fetchShowPage(0), { name: 'HttpError', status: 404 });
});

test('other errors are never treated as the end of the list', async () => {
  answerWith(500);
  await assert.rejects(fetchShowPage(7), { status: 500 });
});

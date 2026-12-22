import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applicationSchema } from './schema.ts';

const file = (type: string, size = 10) => [{ type, size }] as unknown as FileList;
const valid = {
  name: ' Asha Perera ',
  email: 'asha@example.com',
  yearsExperience: '4',
  projects: [{ title: 'Tracker', url: 'https://example.com' }],
  resume: file('application/pdf'),
};
const errorsFor = (changes: object) => {
  const result = applicationSchema.safeParse({ ...valid, ...changes });
  return result.success ? [] : result.error.issues.map((issue) => issue.path.join('.'));
};

test('valid input is trimmed and converted', () => {
  const data = applicationSchema.parse(valid);
  assert.equal(data.name, 'Asha Perera');
  assert.equal(data.yearsExperience, 4);
});

test('each bad field is reported at its own path', () => {
  assert.deepEqual(errorsFor({ email: 'nope' }), ['email']);
  assert.deepEqual(errorsFor({ yearsExperience: '-1' }), ['yearsExperience']);
  assert.deepEqual(errorsFor({ projects: [] }), ['projects']);
  assert.deepEqual(errorsFor({ projects: [{ title: 'x', url: 'javascript:alert(1)' }] }), ['projects.0.url']);
});

test('the file must be a small PDF', () => {
  assert.deepEqual(errorsFor({ resume: file('image/png') }), ['resume']);
  assert.deepEqual(errorsFor({ resume: file('application/pdf', 2_000_000) }), ['resume']);
});

import { expect, test } from 'vitest';
import { bucketOf, isEnabled } from './flags.ts';

const users = Array.from({ length: 5000 }, (_, index) => `user-${index}`);

test('a user always lands in the same bucket', () => {
  expect(bucketOf('asha', 'new-greeting')).toBe(bucketOf('asha', 'new-greeting'));
});

test('0 and 100 percent mean nobody and everybody, and unknown flags are off', () => {
  expect(users.some((user) => isEnabled({ a: { percent: 0 } }, 'a', user))).toBe(false);
  expect(users.every((user) => isEnabled({ a: { percent: 100 } }, 'a', user))).toBe(true);
  expect(isEnabled({}, 'a', 'asha')).toBe(false);
});

test('a percentage reaches roughly that share of users', () => {
  const on = users.filter((user) => isEnabled({ a: { percent: 25 } }, 'a', user)).length;
  expect(on / users.length).toBeGreaterThan(0.2);
  expect(on / users.length).toBeLessThan(0.3);
});

test('raising the percentage never takes the feature away from anyone', () => {
  const at = (percent: number) => users.filter((user) => isEnabled({ a: { percent } }, 'a', user));
  const at50 = new Set(at(50));
  expect(at(10).every((user) => at50.has(user))).toBe(true);
});

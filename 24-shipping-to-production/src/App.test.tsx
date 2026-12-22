import { render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App.tsx';

afterEach(() => vi.unstubAllGlobals());

test('shows the new greeting when the flag is on', async () => {
  vi.stubGlobal('fetch', async () => Response.json({ 'new-greeting': { percent: 100 } }));
  render(<App userId="asha" />);
  expect(await screen.findByText('Good to see you!')).toBeInTheDocument();
});

test('still works when the flags cannot be loaded', async () => {
  vi.stubGlobal('fetch', async () => { throw new TypeError('offline'); });
  render(<App userId="asha" />);
  expect(await screen.findByText('Hello')).toBeInTheDocument();
});

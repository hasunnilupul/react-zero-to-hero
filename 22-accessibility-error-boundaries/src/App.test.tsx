import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import App from './App.tsx';

// React logs caught errors. Keep the expected ones out of the test output.
beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => {}));
afterEach(() => vi.restoreAllMocks());

test('axe finds no problems', async () => {
  const { container } = render(<App />);
  // jsdom has no layout, so contrast must be checked in a real browser.
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  expect(results.violations).toEqual([]);
});

test('a crash in one section leaves the rest working', async () => {
  const user = userEvent.setup();
  render(<App />);

  await user.click(screen.getByRole('button', { name: 'Break the forecast' }));
  expect(screen.getByRole('alert')).toHaveTextContent("isn't available");
  expect(screen.getByRole('heading', { name: 'Notes' })).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Try again' }));
  expect(screen.getByText('Sunny in Colombo')).toBeInTheDocument();
});

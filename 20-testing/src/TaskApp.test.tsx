import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { expect, test } from 'vitest';
import { server } from '../test/server.ts';
import TaskApp from './TaskApp.tsx';

test('shows a loading message, then the tasks', async () => {
  render(<TaskApp />);
  expect(screen.getByRole('status')).toHaveTextContent('Loading');

  expect(await screen.findByText('Write tests')).toBeInTheDocument();
  expect(screen.getByText('1 task left')).toBeInTheDocument();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

test('adds a task and clears the box', async () => {
  const user = userEvent.setup();
  render(<TaskApp />);

  const input = await screen.findByRole('textbox', { name: 'New task' });
  await user.type(input, 'Learn MSW');
  await user.click(screen.getByRole('button', { name: 'Add' }));

  expect(await screen.findByText('Learn MSW')).toBeInTheDocument();
  expect(screen.getByText('2 tasks left')).toBeInTheDocument();
  expect(input).toHaveValue('');
});

test('hides completed tasks', async () => {
  const user = userEvent.setup();
  render(<TaskApp />);

  await user.click(await screen.findByRole('checkbox', { name: 'Hide completed' }));

  expect(screen.queryByText('Drink water')).not.toBeInTheDocument();
  expect(screen.getByText('Write tests')).toBeInTheDocument();
});

test('shows an error and recovers when the user tries again', async () => {
  const user = userEvent.setup();
  server.use(http.get('/api/tasks', () => new HttpResponse(null, { status: 500 }), { once: true }));
  render(<TaskApp />);

  expect(await screen.findByRole('alert')).toHaveTextContent('having trouble');
  await user.click(screen.getByRole('button', { name: 'Try again' }));

  expect(await screen.findByText('Write tests')).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

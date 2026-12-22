import { type SubmitEvent, useCallback, useEffect, useState } from 'react';
import { summarize, type Task } from './tasks.ts';
import { useToggle } from './useToggle.ts';

async function request<T>(options?: RequestInit): Promise<T> {
  const response = await fetch('/api/tasks', options);
  if (!response.ok) throw new Error('The server is having trouble.');
  return response.json();
}

export default function TaskApp() {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hideDone, toggleHideDone] = useToggle();

  const load = useCallback(() => {
    setError(null);
    request<Task[]>().then(setTasks, (reason: Error) => setError(reason.message));
  }, []);

  useEffect(load, [load]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const title = String(new FormData(form).get('title')).trim();
    if (title === '') return;

    try {
      const task = await request<Task>({ method: 'POST', body: JSON.stringify({ title }) });
      setTasks((current) => [...(current ?? []), task]);
      form.reset();
    } catch (reason) {
      setError((reason as Error).message);
    }
  }

  if (tasks === null && error === null) return <p role="status">Loading…</p>;

  return (
    <main>
      <h1>Tasks</h1>
      {error && (
        <p role="alert">
          {error} <button type="button" onClick={load}>Try again</button>
        </p>
      )}
      {tasks && (
        <>
          <p>{summarize(tasks)}</p>
          <form onSubmit={handleSubmit}>
            <label>
              New task <input name="title" />
            </label>{' '}
            <button type="submit">Add</button>
          </form>
          <label>
            <input type="checkbox" checked={hideDone} onChange={toggleHideDone} /> Hide completed
          </label>
          <ul>
            {tasks
              .filter((task) => !(hideDone && task.completed))
              .map((task) => (
                <li key={task.id}>{task.title}</li>
              ))}
          </ul>
        </>
      )}
    </main>
  );
}

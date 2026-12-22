import { type SubmitEvent, useReducer, useRef, useState } from 'react';
import Button from './components/Button.tsx';
import Notice from './components/Notice.tsx';
import Select from './components/Select.tsx';
import TaskList from './components/TaskList.tsx';
import { useLocalStorage } from './hooks/useLocalStorage.ts';
import { tasksReducer } from './tasksReducer.ts';

const THEMES = [
  { id: 'light', name: 'Light' },
  { id: 'dark', name: 'Dark' },
] as const;
type ThemeId = (typeof THEMES)[number]['id'];

const isThemeId = (value: unknown): value is ThemeId => value === 'light' || value === 'dark';

export default function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, [
    { id: '1', title: 'Turn on strict mode', completed: true },
  ]);
  const [showNotice, setShowNotice] = useState(true);
  const [themeId, setThemeId] = useLocalStorage<ThemeId>('ts-theme', 'light', isThemeId);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = String(new FormData(event.currentTarget).get('title')).trim();
    if (title === '') return;
    dispatch({ type: 'added', id: crypto.randomUUID(), task: { title } });
    event.currentTarget.reset();
    inputRef.current?.focus();
  }

  return (
    <main data-theme={themeId}>
      <h1>TypeScript with React</h1>
      {showNotice && (
        <Notice dismissible onDismiss={() => setShowNotice(false)}>Every prop here is checked. </Notice>
      )}
      <Select
        label="Theme"
        options={THEMES}
        value={THEMES.find((theme) => theme.id === themeId) ?? THEMES[0]}
        getKey={(theme) => theme.id}
        getLabel={(theme) => theme.name}
        onChange={(theme) => setThemeId(theme.id)}
      />
      <form onSubmit={handleSubmit}>
        <label>
          New task <input ref={inputRef} name="title" />
        </label>{' '}
        <Button type="submit" variant="primary">Add</Button>
      </form>
      <TaskList
        state={{ status: 'success', data: tasks }}
        onToggle={(task) =>
          dispatch({ type: 'changed', id: task.id, patch: { completed: !task.completed } })
        }
        onRemove={(id) => dispatch({ type: 'removed', id })}
      />
    </main>
  );
}

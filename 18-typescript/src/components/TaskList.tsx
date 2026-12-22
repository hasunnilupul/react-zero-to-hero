import type { RequestState, Task } from '../types.ts';
import Button from './Button.tsx';

type TaskListProps = {
  state: RequestState<Task[]>;
  onToggle: (task: Task) => void;
  onRemove: (id: Task['id']) => void;
};

export default function TaskList({ state, onToggle, onRemove }: TaskListProps) {
  switch (state.status) {
    case 'loading':
      return <p role="status">Loading…</p>;
    case 'error':
      return <p role="alert">{state.message}</p>;
    case 'success':
      return (
        <ul>
          {state.data.map((task) => (
            <li key={task.id}>
              <label>
                <input type="checkbox" checked={task.completed} onChange={() => onToggle(task)} />
                {task.title}
              </label>{' '}
              <Button variant="danger" onClick={() => onRemove(task.id)}>Delete</Button>
            </li>
          ))}
        </ul>
      );
  }
}

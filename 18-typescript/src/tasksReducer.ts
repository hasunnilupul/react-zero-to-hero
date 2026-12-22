import type { NewTask, Task, TaskPatch } from './types.ts';

export type TasksAction =
  | { type: 'added'; id: string; task: NewTask }
  | { type: 'changed'; id: string; patch: TaskPatch }
  | { type: 'removed'; id: string };

export function tasksReducer(tasks: Task[], action: TasksAction): Task[] {
  switch (action.type) {
    case 'added':
      return [...tasks, { ...action.task, id: action.id, completed: false }];
    case 'changed':
      return tasks.map((task) => (task.id === action.id ? { ...task, ...action.patch } : task));
    case 'removed':
      return tasks.filter((task) => task.id !== action.id);
    default:
      // If a new action type is added and not handled, this line stops compiling.
      return assertNever(action);
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled action: ${JSON.stringify(value)}`);
}

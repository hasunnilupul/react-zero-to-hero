import { createContext, use, useEffect, useReducer } from 'react';
import { readValue } from '../hooks/useLocalStorage.js';
import { tasksReducer } from '../tasksReducer.js';

// Two contexts on purpose (Article 9: split by how often things change).
// `state` changes on every edit. `dispatch` never changes.
const TasksStateContext = createContext(null);
const TasksDispatchContext = createContext(null);

function isTask(item) {
  return (
    typeof item === 'object' &&
    item !== null &&
    typeof item.id === 'string' &&
    typeof item.text === 'string' &&
    typeof item.completed === 'boolean'
  );
}

const isTaskList = (value) => Array.isArray(value) && value.every(isTask);

// Runs once, on the first render only (the third argument to useReducer).
function loadState() {
  return { tasks: readValue('tasks', () => [], isTaskList), lastDeleted: null };
}

export function TasksProvider({ children }) {
  const [state, dispatch] = useReducer(tasksReducer, undefined, loadState);

  // Save the list whenever it changes. `lastDeleted` is not saved: undo is for
  // this session only.
  useEffect(() => {
    try {
      window.localStorage.setItem('tasks', JSON.stringify(state.tasks));
    } catch {
      // Storage full or blocked. The app keeps working, it just won't persist.
    }
  }, [state.tasks]);

  return (
    <TasksDispatchContext value={dispatch}>
      <TasksStateContext value={state}>{children}</TasksStateContext>
    </TasksDispatchContext>
  );
}

export function useTasksState() {
  const context = use(TasksStateContext);
  if (context === null) {
    throw new Error('useTasksState must be used inside a <TasksProvider>.');
  }
  return context;
}

export function useTasksDispatch() {
  const context = use(TasksDispatchContext);
  if (context === null) {
    throw new Error('useTasksDispatch must be used inside a <TasksProvider>.');
  }
  return context;
}

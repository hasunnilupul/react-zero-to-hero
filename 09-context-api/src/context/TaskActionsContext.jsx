import { createContext, use, useMemo } from 'react';

const TaskActionsContext = createContext(null);

// Only the *actions* go in here, never the task list itself. The handlers are
// stable (see useTasks), so this value never changes and consumers never
// re-render because of it. Put `tasks` in here and every row re-renders on
// every change, even inside memo().
export function TaskActionsProvider({ onToggle, onEdit, onDelete, children }) {
  const value = useMemo(
    () => ({ onToggle, onEdit, onDelete }),
    [onToggle, onEdit, onDelete],
  );

  return <TaskActionsContext value={value}>{children}</TaskActionsContext>;
}

export function useTaskActions() {
  const context = use(TaskActionsContext);
  if (context === null) {
    throw new Error('useTaskActions must be used inside a <TaskActionsProvider>.');
  }
  return context;
}

import { useTasksDispatch, useTasksState } from '../context/TasksContext.jsx';

// Appears after a delete. The reducer remembers the task and where it was.
// It now lives in ProtectedLayout, so it survives navigating between pages.
export default function UndoBar() {
  const { lastDeleted } = useTasksState();
  const dispatch = useTasksDispatch();

  if (lastDeleted === null) return null;

  return (
    <div className="undo" role="status">
      <span>Deleted "{lastDeleted.task.text}".</span>
      <button type="button" onClick={() => dispatch({ type: 'deletionUndone' })}>
        Undo
      </button>
    </div>
  );
}

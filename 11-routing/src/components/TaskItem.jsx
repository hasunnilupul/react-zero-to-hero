import { memo, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useTasksDispatch } from '../context/TasksContext.jsx';
import { useRenderBadge } from '../hooks/useRenderBadge.js';
import { useToggle } from '../hooks/useToggle.js';

// The only prop is `task`. `dispatch` comes from context and never changes, so
// a row re-renders only when its own task object is replaced.
const TaskItem = memo(function TaskItem({ task }) {
  const dispatch = useTasksDispatch();
  const [isEditing, , setIsEditing] = useToggle(false);
  const [draft, setDraft] = useState(task.text);
  const itemRef = useRef(null);
  const editInputRef = useRef(null);

  useRenderBadge(itemRef);

  useEffect(() => {
    if (isEditing) editInputRef.current?.select();
  }, [isEditing]);

  function startEditing() {
    setDraft(task.text);
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
  }

  function handleSave(event) {
    event.preventDefault();

    const trimmed = draft.trim();
    if (trimmed !== '' && trimmed !== task.text) {
      dispatch({ type: 'edited', id: task.id, text: trimmed });
    }
    setIsEditing(false);
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') cancelEditing();
  }

  if (isEditing) {
    return (
      <li ref={itemRef} className="task editing">
        <form className="edit-form" onSubmit={handleSave}>
          <input
            ref={editInputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            aria-label={`Edit task "${task.text}"`}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={cancelEditing}>Cancel</button>
        </form>
      </li>
    );
  }

  return (
    <li ref={itemRef} className={task.completed ? 'task done' : 'task'}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => dispatch({ type: 'toggled', id: task.id })}
        />
        <span>{task.text}</span>
      </label>
      <div className="actions">
        {/* A real link to this task's own URL. Right-click and "open in new tab" works. */}
        <Link to={`/tasks/${task.id}`} aria-label={`Details for "${task.text}"`}>
          Details
        </Link>
        <button type="button" onClick={startEditing}>Edit</button>
        <button type="button" onClick={() => dispatch({ type: 'deleted', id: task.id })}>
          Delete
        </button>
      </div>
    </li>
  );
});

export default TaskItem;

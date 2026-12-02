import { memo, useEffect, useRef, useState } from 'react';
import { useTaskActions } from '../context/TaskActionsContext.jsx';
import { useRenderBadge } from '../hooks/useRenderBadge.js';
import { useToggle } from '../hooks/useToggle.js';

// The only prop is `task`. The handlers come from context, so memo() has just
// one thing to compare, and context changes are the only other way in.
const TaskItem = memo(function TaskItem({ task }) {
  const { onToggle, onEdit, onDelete } = useTaskActions();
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
      onEdit(task.id, trimmed);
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
        <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)} />
        <span>{task.text}</span>
      </label>
      <div className="actions">
        <button type="button" onClick={startEditing}>Edit</button>
        <button type="button" onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </li>
  );
});

export default TaskItem;

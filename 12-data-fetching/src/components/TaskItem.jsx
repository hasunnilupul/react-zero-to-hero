import { memo, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useRenderBadge } from '../hooks/useRenderBadge.js';
import { useToggle } from '../hooks/useToggle.js';
import { useDeleteTask, useEditTask, useToggleTask } from '../queries/tasks.js';

const TaskItem = memo(function TaskItem({ task }) {
  const toggleTask = useToggleTask();
  const editTask = useEditTask();
  const deleteTask = useDeleteTask();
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
    editTask.reset(); // forget an old error
    setIsEditing(true);
  }

  function handleSave(event) {
    event.preventDefault();

    const trimmed = draft.trim();
    if (trimmed === '' || trimmed === task.text) {
      setIsEditing(false);
      return;
    }
    editTask.mutate(
      { id: task.id, text: trimmed },
      { onSuccess: () => setIsEditing(false) },
    );
  }

  if (isEditing) {
    return (
      <li ref={itemRef} className="task editing">
        <form className="edit-form" onSubmit={handleSave}>
          <input
            ref={editInputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => event.key === 'Escape' && setIsEditing(false)}
            aria-label={`Edit task "${task.text}"`}
          />
          <button type="submit" disabled={editTask.isPending}>
            {editTask.isPending ? 'Saving…' : 'Save'}
          </button>
          <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
        </form>
        {editTask.isError && <p className="error" role="alert">{editTask.error.message}</p>}
      </li>
    );
  }

  return (
    <li ref={itemRef} className={task.completed ? 'task done' : 'task'}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask.mutate({ id: task.id, completed: !task.completed })}
        />
        <span>{task.text}</span>
      </label>
      <div className="actions">
        <Link to={`/tasks/${task.id}`} aria-label={`Details for "${task.text}"`}>
          Details
        </Link>
        <button type="button" onClick={startEditing}>Edit</button>
        <button
          type="button"
          disabled={deleteTask.isPending}
          onClick={() => deleteTask.mutate(task.id)}
        >
          {deleteTask.isPending ? 'Deleting…' : 'Delete'}
        </button>
      </div>
      {(toggleTask.isError || deleteTask.isError) && (
        <p className="error row-error" role="alert">
          {(toggleTask.error ?? deleteTask.error).message}
        </p>
      )}
    </li>
  );
});

export default TaskItem;

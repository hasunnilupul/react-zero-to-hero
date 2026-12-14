import { Link, useNavigate, useParams } from 'react-router';
import { useTasksDispatch, useTasksState } from '../context/TasksContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function TaskDetailPage() {
  // URL params are always strings. Our task ids are strings too, so no conversion.
  const { taskId } = useParams();
  const { tasks } = useTasksState();
  const dispatch = useTasksDispatch();
  const navigate = useNavigate();

  const task = tasks.find((item) => item.id === taskId);

  useDocumentTitle(task ? `${task.text} · Task Tracker` : 'Task not found · Task Tracker');

  // A valid URL can still point at something that doesn't exist (a deleted
  // task, an old bookmark). Handle it like any other state.
  if (task === undefined) {
    return (
      <section>
        <h2>Task not found</h2>
        <p>It may have been deleted.</p>
        <Link to="/tasks">Back to tasks</Link>
      </section>
    );
  }

  function handleDelete() {
    navigate('/tasks');
    dispatch({ type: 'deleted', id: task.id });
  }

  return (
    <section>
      <p>
        <Link to="/tasks">← Back to tasks</Link>
      </p>
      <h2>{task.text}</h2>
      <p>Status: {task.completed ? 'Completed' : 'Not done yet'}</p>
      <div className="actions">
        <button type="button" onClick={() => dispatch({ type: 'toggled', id: task.id })}>
          {task.completed ? 'Mark as not done' : 'Mark as done'}
        </button>
        <button type="button" onClick={handleDelete}>Delete</button>
      </div>
    </section>
  );
}

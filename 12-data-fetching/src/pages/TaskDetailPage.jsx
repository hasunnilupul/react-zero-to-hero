import { Link, useNavigate, useParams } from 'react-router';
import LoadError from '../components/LoadError.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useDeleteTask, useTask, useToggleTask } from '../queries/tasks.js';

export default function TaskDetailPage() {
  const { taskId } = useParams();
  const { data: task, isPending, isError, error, refetch } = useTask(taskId);
  const toggleTask = useToggleTask();
  const deleteTask = useDeleteTask();
  const navigate = useNavigate();

  useDocumentTitle(task ? `${task.text} · Task Tracker` : 'Task · Task Tracker');

  if (isPending) return <p role="status">Loading task…</p>;

  if (isError) {
    // A 404 is an answer, not a failure: this task does not exist.
    if (error.status === 404) {
      return (
        <section>
          <h2>Task not found</h2>
          <p>It may have been deleted.</p>
          <Link to="/tasks">Back to tasks</Link>
        </section>
      );
    }
    return <LoadError error={error} onRetry={refetch} />;
  }

  function handleDelete() {
    deleteTask.mutate(task.id, { onSuccess: () => navigate('/tasks') });
  }

  return (
    <section>
      <p>
        <Link to="/tasks">← Back to tasks</Link>
      </p>
      <h2>{task.text}</h2>
      <p>Status: {task.completed ? 'Completed' : 'Not done yet'}</p>
      <div className="actions">
        <button
          type="button"
          onClick={() => toggleTask.mutate({ id: task.id, completed: !task.completed })}
        >
          {task.completed ? 'Mark as not done' : 'Mark as done'}
        </button>
        <button type="button" disabled={deleteTask.isPending} onClick={handleDelete}>
          {deleteTask.isPending ? 'Deleting…' : 'Delete'}
        </button>
      </div>
      {(toggleTask.isError || deleteTask.isError) && (
        <p className="error" role="alert">
          {(toggleTask.error ?? deleteTask.error).message}
        </p>
      )}
    </section>
  );
}

import { Link } from 'react-router';
import LoadError from '../components/LoadError.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useTasks } from '../queries/tasks.js';

// Same query as the tasks page, so it shares the cache: arrive here after
// visiting /tasks and the numbers show instantly, with no second request.
export default function SummaryPage() {
  const { data: tasks, isPending, isError, error, refetch } = useTasks();

  useDocumentTitle('Summary · Task Tracker');

  if (isPending) return <p role="status">Loading…</p>;
  if (isError) return <LoadError error={error} onRetry={refetch} />;

  const done = tasks.filter((task) => task.completed).length;
  const remaining = tasks.length - done;

  return (
    <section>
      <h2>Summary</h2>
      <ul className="summary">
        <li>{tasks.length} total</li>
        <li>{done} completed</li>
        <li>
          {remaining} left
          {remaining > 0 && (
            <>
              {' '}
              · <Link to="/tasks?filter=active">show them</Link>
            </>
          )}
        </li>
      </ul>
    </section>
  );
}

import { Link } from 'react-router';
import { useTasksState } from '../context/TasksContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

// A second page that reads the same task list. The provider lives in the layout
// route, so the data is already there when you arrive.
export default function SummaryPage() {
  const { tasks } = useTasksState();
  const done = tasks.filter((task) => task.completed).length;
  const remaining = tasks.length - done;

  useDocumentTitle('Summary · Task Tracker');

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

import { Link, useLocation } from 'react-router';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function NotFoundPage() {
  const { pathname } = useLocation();
  useDocumentTitle('Page not found · Task Tracker');

  return (
    <section>
      <h2>Page not found</h2>
      <p>
        There is nothing at <code>{pathname}</code>.
      </p>
      <Link to="/tasks">Go to your tasks</Link>
    </section>
  );
}

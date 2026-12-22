import { Link } from 'react-router';
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle.js';

export default function NotFoundPage() {
  useDocumentTitle('Page not found · ShowShelf');
  return (
    <>
      <h1>Page not found</h1>
      <Link to="/">Go to browse</Link>
    </>
  );
}

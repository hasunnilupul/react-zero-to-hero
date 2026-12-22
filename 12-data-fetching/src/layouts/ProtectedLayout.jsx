import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

// Guards every route inside it. There is no TasksProvider any more: the tasks
// now live in the TanStack Query cache, which is available everywhere.
export default function ProtectedLayout() {
  const { user } = useAuth();
  const location = useLocation();

  if (user === null) {
    const from = location.pathname + location.search;
    return <Navigate to="/login" replace state={{ from }} />;
  }

  return <Outlet />;
}

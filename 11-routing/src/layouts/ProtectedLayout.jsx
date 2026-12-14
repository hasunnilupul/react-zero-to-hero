import { Navigate, Outlet, useLocation } from 'react-router';
import UndoBar from '../components/UndoBar.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { TasksProvider } from '../context/TasksContext.jsx';

// Guards every route inside it. Signed-out visitors are sent to /login and we
// remember where they were heading. Signed-in visitors get the tasks provider,
// which stays mounted while they move between the child pages.
export default function ProtectedLayout() {
  const { user } = useAuth();
  const location = useLocation();

  if (user === null) {
    const from = location.pathname + location.search;
    return <Navigate to="/login" replace state={{ from }} />;
  }

  return (
    <TasksProvider>
      <UndoBar />
      <Outlet />
    </TasksProvider>
  );
}

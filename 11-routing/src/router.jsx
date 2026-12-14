import { createBrowserRouter, Navigate } from 'react-router';
import ProtectedLayout from './layouts/ProtectedLayout.jsx';
import RootLayout from './layouts/RootLayout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import SummaryPage from './pages/SummaryPage.jsx';
import TaskDetailPage from './pages/TaskDetailPage.jsx';
import TasksPage from './pages/TasksPage.jsx';

// One array describes every URL in the app. Children render inside their
// parent's <Outlet />. A route with no `path` is a layout route: it wraps its
// children without adding anything to the URL.
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to="/tasks" replace /> },
      { path: 'login', element: <LoginPage /> },
      {
        element: <ProtectedLayout />,
        children: [
          { path: 'tasks', element: <TasksPage /> },
          { path: 'tasks/:taskId', element: <TaskDetailPage /> },
          { path: 'summary', element: <SummaryPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

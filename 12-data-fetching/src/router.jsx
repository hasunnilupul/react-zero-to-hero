import { createBrowserRouter, Navigate } from 'react-router';
import ProtectedLayout from './layouts/ProtectedLayout.jsx';
import RootLayout from './layouts/RootLayout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import SummaryPage from './pages/SummaryPage.jsx';
import TaskDetailPage from './pages/TaskDetailPage.jsx';
import TasksPage from './pages/TasksPage.jsx';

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

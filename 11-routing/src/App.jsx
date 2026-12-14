// In React Router 8, RouterProvider comes from 'react-router/dom'.
// Everything else comes from 'react-router'. There is no react-router-dom anymore.
import { RouterProvider } from 'react-router/dom';
import { router } from './router.jsx';

export default function App() {
  return <RouterProvider router={router} />;
}

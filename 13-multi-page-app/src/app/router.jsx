import { createBrowserRouter } from 'react-router';
import BrowsePage from '../pages/BrowsePage.jsx';
import FavoritesPage from '../pages/FavoritesPage.jsx';
import NotFoundPage from '../pages/NotFoundPage.jsx';
import RouteError from '../pages/RouteError.jsx';
import SearchPage from '../pages/SearchPage.jsx';
import ShowPage from '../pages/ShowPage.jsx';
import RootLayout from './RootLayout.jsx';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />, // the header itself crashed
    children: [
      {
        errorElement: <RouteError />, // a page crashed: the header stays
        children: [
          { index: true, element: <BrowsePage /> },
          { path: 'search', element: <SearchPage /> },
          { path: 'shows/:showId', element: <ShowPage /> },
          { path: 'favorites', element: <FavoritesPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);

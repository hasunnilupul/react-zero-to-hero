import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router/dom';
import { FavoritesProvider } from '../features/favorites/FavoritesContext.jsx';
import { ThemeProvider } from '../features/theme/ThemeContext.jsx';
import { queryClient } from './queryClient.js';
import { router } from './router.jsx';

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <FavoritesProvider>
          <RouterProvider router={router} />
        </FavoritesProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

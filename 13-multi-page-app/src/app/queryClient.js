import { QueryClient } from '@tanstack/react-query';
import { shouldRetry } from '../shared/http.js';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // TV shows rarely change, and the API itself caches for an hour.
      staleTime: 5 * 60_000,
      retry: shouldRetry,
    },
  },
});

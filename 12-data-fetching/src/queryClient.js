import { QueryClient } from '@tanstack/react-query';
import { ApiError } from './api.js';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data counts as fresh for 30 seconds: no refetch while you click around.
      staleTime: 30_000,
      // Retry network and 5xx errors twice. A 4xx will not get better by asking again.
      retry: (failureCount, error) => {
        const isClientError = error instanceof ApiError && error.status < 500;
        return !isClientError && failureCount < 2;
      },
    },
  },
});

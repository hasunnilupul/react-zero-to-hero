# 12: Data Fetching with TanStack Query

The Article 11 tracker, now loading its tasks from an API with TanStack Query 5. The API is a small in-memory mock that runs inside the Vite dev server (`server/`), with a 600 ms delay so loading states are visible. Restarting the dev server resets its data.

```
pnpm install
pnpm dev
pnpm test
```

Needs Node 22.22 or newer (a React Router 8 requirement). Sign in with any name.

## Break it on purpose

1. In `src/api.js`, change `/api` to `/apix`. Reload: the list shows the error state, and "Try again" works once you change it back. Watch the network tab: the query retries twice before giving up.
2. Tick "Fail to save me". The checkbox flips at once, then rolls back with an error, because the mock server refuses to update any task with "fail" in its text. Delete the `onError` handler in `useToggleTask` and watch the UI keep lying.
3. Delete the `await queryClient.cancelQueries(...)` line from `useToggleTask`, then toggle a task right after a refetch starts (switch tabs and back) and see if the guess gets overwritten.
4. In `queries/tasks.js`, change the detail key to `['tasks', 'detail']` (no `id`). Open two different tasks and see them share one cache entry.
5. Set `staleTime` to `0` in `queryClient.js`, then click between Tasks and Summary and watch the requests. Set it to `Infinity` and notice you never see updates.
6. Open `/tasks/not-a-real-id`: a 404 is shown as "Task not found" and is not retried.
7. Remove `queryClient.clear()` from `UserMenu`, sign out and sign in with another name, and notice the old tasks flash.

## Stretch goals

- Make delete optimistic, with a rollback.
- Show a small "Saving…" badge on a row while its toggle is in flight (`useIsMutating`).
- Add a `staleTime` of 5 minutes just for the detail query, and compare the behaviour.
- Add the TanStack Query devtools (`pnpm add @tanstack/react-query-devtools`) and watch the cache change as you click.

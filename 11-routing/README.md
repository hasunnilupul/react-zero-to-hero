# 11: Routing with React Router

The Article 10 tracker split into pages with React Router 8 (data mode): `/tasks`, `/tasks/:taskId`, `/summary`, `/login` and a not-found page. `App.jsx` is now just a `RouterProvider`; the route map is in `router.jsx`.

```
pnpm install
pnpm dev
pnpm test
```

Needs Node 22.22 or newer (a React Router 8 requirement). Sign in with any name, add a few tasks, click "Details" on one, then press Back and Forward. Try `/tasks?filter=active` by hand, and `/nope`.

## Break it on purpose

1. Type `/tasks?filter=banana` in the address bar. The list falls back to "All" because of `filterIdFromParams`. Remove that check and see what happens to `activeFilter`.
2. Replace the "Details" `Link` in `TaskItem.jsx` with a plain `<a href>`. Click it and watch the page reload and the undo state disappear.
3. Move `<TasksProvider>` (and `<UndoBar />`) from `ProtectedLayout` into `TasksPage`. Open a task's detail page: it throws, because there is no provider above it. That is why the provider lives in the layout route.
4. Sign out while on `/tasks?filter=active`, then sign in again. You land back on the filtered list. Delete the `state={{ from }}` and see where you land instead.
5. Open `/tasks/not-a-real-id`.
6. Import from `react-router-dom` instead of `react-router`. It does not exist in v8.

## Stretch goals

- Make the "Back to tasks" link keep the filter the user came from.
- Move the search text into the URL (`?q=`). Use `{ replace: true }` and check that typing still feels right.
- Add a `/tasks/:taskId/edit` child route and move the edit form out of the row.
- Add a sort order to the URL (`?sort=newest`) and validate it the way `filterIdFromParams` does.

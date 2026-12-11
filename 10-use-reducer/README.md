# 10: useReducer and Complex State

The Article 9 tracker with its task logic moved into a reducer. `useTasks` and `TaskActionsContext` are gone. In their place: `tasksReducer.js` (the rules), `TasksContext.jsx` (state and dispatch in two contexts) and a new undo-delete feature.

```
pnpm install
pnpm dev
pnpm test
```

Sign in with any name, add a few tasks, delete one and click "Undo". Then click "Add 2,000 sample tasks", toggle one task and watch the "renders: N" labels. Only the toggled row's count goes up.

## Break it on purpose

1. In `tasksReducer.js`, change the `toggled` case to mutate: `const task = state.tasks.find(...); task.completed = !task.completed; return state;`. Click a checkbox. Nothing happens, and `pnpm test` fails because the test state is frozen.
2. Move `crypto.randomUUID()` from `createTask` into the `added` case (and pass only the text in the action). Add a task and look at the ids in `localStorage`. Then think about what Strict Mode's double call means here.
3. Change the `default` case to `return state` and dispatch `{ type: 'toggle', id }` from a row. Notice how quietly it fails. Then put the `throw` back.
4. Put `state` and `dispatch` in one context value and watch every row's render count climb on a single toggle.
5. Call `useTasksState()` inside `TaskItem` and toggle one task with 2,000 rows on screen.

## Stretch goals

- Add an `allToggled` action (mark everything complete, or everything incomplete). Write the test first.
- Make `lastDeleted` a list so you can undo more than one delete.
- Add an action log: store every action in a `history` array and show the last five in the footer.

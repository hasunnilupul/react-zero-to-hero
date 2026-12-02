# 09: Context API

The Article 8 tracker, reorganized around Context: a theme, a (fake) login, and task actions that no longer pass through `TaskList`.

```
pnpm install
pnpm dev
```

Sign in with any name. Click "Add 2,000 sample tasks", then toggle the theme and watch the "renders: N" labels. The theme button's count goes up. The rows' counts don't.

## Break it on purpose

1. In `Tracker.jsx`, pass `tasks={tasks}` to `TaskActionsProvider`, and in `TaskActionsContext.jsx` add `tasks` to the value and its dependency array. Toggle one task and watch all 2,000 badges climb, even though `TaskItem` is wrapped in `memo`.
2. Undo that, then remove `useMemo` from `ThemeContext.jsx`. The app still behaves the same here. Why? (Hint: when does `ThemeProvider` re-render?)
3. Render `<ThemeToggle />` outside the providers (in `main.jsx`) and read the error.
4. Delete the `null` check in `useTheme` and see how much worse the error message gets.

## Stretch goals

- Split `AuthContext` into one context for `user` and one for `login`/`logout`
- Add a `LanguageContext` with two languages and a `t()` helper
- Move the tasks into a `TasksContext` with `useReducer` (preview of Article 10)

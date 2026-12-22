# 18: TypeScript with React

A small typed task list: typed props, a generic `Select`, a generic `useLocalStorage`, a reducer with a discriminated union, and strict compiler settings.

```
pnpm install
pnpm dev
pnpm typecheck
```

Vite does not check types when it runs or bundles your code. `pnpm typecheck` (also part of `pnpm build`) does.

## Break it on purpose

1. Open `src/mistakes.tsx`, delete a `@ts-expect-error` comment, and run `pnpm typecheck`.
2. Add `| { type: 'cleared' }` to `TasksAction` without handling it. The compiler points at `assertNever`.
3. Rename `title` to `name` in `Task` and follow the errors. That list is your refactoring to-do list.
4. In `App.tsx`, remove the `?` from `inputRef.current?.focus()`.

## Stretch goals

- Make `Button` render a link when it is given `href`, using a discriminated union.
- Convert the Article 14 `Tabs` to TypeScript.

# 17: Concurrent React

Four demos: Suspense with `use`, `useDeferredValue`, `useTransition`, and a comment form with `useActionState`, `useFormStatus` and `useOptimistic`. The "server" is `src/api.js`, which waits before it answers.

```
pnpm install
pnpm dev
```

## Break it on purpose

1. In `Profile`, call `use(fetchUser())` directly inside `User`. A new promise on every render means it never finishes loading. React warns about it.
2. Remove the inner `<Suspense>`. The user now waits for the slower posts.
3. In `Search`, pass `query` instead of `deferredQuery`, then type quickly.
4. Remove `memo` from `Results` and type again.
5. Send a comment with "fail" in it and watch the optimistic comment disappear.

## Stretch goals

- Keep the text in the box when a comment fails (return it in the action state and use `defaultValue`).
- Wrap `Load profile` in `startTransition` and press it twice. The old profile stays on screen.

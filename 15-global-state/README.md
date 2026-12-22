# 15: Global State: Zustand and Redux Toolkit

The same shopping cart written twice, once with Zustand and once with Redux Toolkit, behind one shared view.

```
pnpm install
pnpm dev
pnpm test
```

## Break it on purpose

1. In `ZustandCart`, remove `useShallow`. The selector returns a new object every time, and React reports an infinite loop.
2. Read the whole store in `Badge` with `useCartStore()`. Use the React DevTools highlighter and watch it render on every status change.
3. Remove `partialize`, start a checkout and reload while it is pending. The button is stuck.
4. In `cartSlice`, both change `state.items` and return a new object. Immer throws.
5. Add six items and check out to see the error path.

## Stretch goals

- Add a "clear cart" action to both versions and compare what you had to touch.
- Install the Redux DevTools extension and replay your clicks.

# 22: Accessibility and Error Boundaries

A notes list with a keyboard-friendly dialog and spoken updates, and a weather box that can crash without taking the page with it.

```
pnpm install
pnpm dev
pnpm test
```

## Try it without a mouse

Press Tab from the top of the page: a "Skip to content" link appears. Delete a note with only the keyboard. Notice where the focus goes when you cancel, and when you confirm.

## Break it on purpose

1. Remove the `ErrorBoundary` in `Weather.tsx` and press "Break the forecast". The whole page disappears.
2. Remove `aria-label` from the delete buttons and run the tests. Then listen to the list with a screen reader.
3. Render the `role="status"` paragraph only when there is a message. Many screen readers stay silent.
4. Remove the effect that focuses the heading in `Notes.tsx`, delete a note, and press Tab.

## Stretch goals

- Add an "Undo" button next to "Deleted …", and decide where the focus should go.
- Write your own error boundary class and compare it with the library.

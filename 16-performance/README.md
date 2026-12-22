# 16: Performance Lab

Four small labs: wasted renders, colocated state, memoized rows and a virtualized list of 100,000 rows. Each lab is loaded on demand with `lazy`.

```
pnpm install
pnpm dev
pnpm analyze   # builds, then writes stats.html
```

Render counts are collected in `window.renders`. In development, Strict Mode renders components twice, so expect doubled numbers. Measure real timings with `pnpm build && pnpm preview`.

## Try this

1. In **Wasted**, type one letter and read `window.renders`. Do the same in **Colocated**.
2. In **Memoized**, click two rows, one after the other. Only the row you left and the row you picked should render.
3. Replace `handleSelect` with an inline arrow function and click again.
4. In **Virtualized**, open the Elements panel and scroll. Count the rows in the DOM.
5. Open the Network tab and switch labs. Each one downloads its own chunk, once.

## Stretch goals

- Preload a lab's chunk when its button is hovered.
- Make the virtualized rows different heights with `measureElement`.

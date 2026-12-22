# 14: Component Design Patterns

Small, dependency-free examples: a composed `Card`, compound `Tabs` that work controlled or uncontrolled, a headless `useDisclosure` hook, and a render prop.

```
pnpm install
pnpm dev
```

## Break it on purpose

1. Render a `<Tab>` outside `<Tabs>` and read the error.
2. In the controlled example, remove `onChange`. The tabs stop responding, because the parent never updates `plan`.
3. Remove `useId` from `Tabs` and use a fixed string. Inspect the page and find the duplicate ids.
4. Delete `handleKeyDown` and try to use the tabs with only a keyboard.

## Stretch goals

- Write `Accordion`, `AccordionItem` and `AccordionPanel` with the same compound pattern.
- Turn `MouseTracker` into a `usePointer` hook and compare the two call sites.

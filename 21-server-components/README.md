# 21: Server Components and Next.js

A small notes app: Server Components, two Client Components, a cached list, a streamed section, and a form handled by a Server Function. The "database" is in memory, so restarting the server resets it.

```
pnpm install
pnpm dev
pnpm build && pnpm start   # the real behavior: static shell plus streaming
```

## Break it on purpose

1. Import `getNote` from `lib/notes.ts` into `AddNoteForm.tsx` and build. The build fails, on purpose.
2. Add `onClick` to the `<ul>` in `app/page.tsx`. Server Components cannot handle events.
3. Remove `updateTag('notes')` and add a note. The list does not change.
4. Remove the `<Suspense>` around `Visitors` and build. Next tells you what would block the page.
5. In the browser's Network tab, search the JavaScript files for "They run on the server". It is not there.

## Stretch goals

- Add a delete button with its own Server Function.
- Cache `getNote` with a tag per note, such as `note-1`.

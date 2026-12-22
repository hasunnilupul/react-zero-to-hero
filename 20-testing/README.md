# 20: Testing React Apps

One small app tested at three levels: a plain function, components with Testing Library and MSW, and a browser test with Playwright.

```
pnpm install
pnpm test        # watch mode
pnpm test:run    # once, for CI

pnpm exec playwright install chromium   # first time only
pnpm test:e2e
```

This folder has no real backend. Vitest uses MSW (`test/server.ts`) and Playwright answers the requests in the test. `pnpm dev` shows the error state, because nothing answers `/api/tasks`.

## Break it on purpose

1. Change "Add" to "Create" in `TaskApp.tsx`. Which tests fail? Would you want them to?
2. Rename the `tasks` state variable. No test should notice.
3. Replace `findByText` with `getByText` in the first test and read the error.
4. In `TaskApp`, delete the `response.ok` check and see which test catches it.
5. Remove the `GET` handler from `test/server.ts`. MSW tells you which request was not mocked.

## Stretch goals

- Test that a failed POST shows an error and keeps the text in the box.
- Add Playwright's Firefox and WebKit projects.

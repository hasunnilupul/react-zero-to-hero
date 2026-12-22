# 24: Shipping to Production

A tiny app with everything around it that production needs: a CI pipeline, a bundle budget, error and performance monitoring, feature flags, and a decision record.

```
pnpm install
pnpm dev
pnpm run ci   # the same checks as the pipeline
```

- `.github/workflows/ci.yml`: the pipeline. GitHub only runs workflows from the root of a repository, so copy it there in your own project.
- `scripts/check-budget.js`: fails when first-load JavaScript passes 90 kB (gzip).
- `src/monitoring.ts`: queues errors, then loads Sentry. Copy `.env.example` to `.env.local` and add your DSN to try it.
- `src/flags.ts` and `public/flags.json`: feature flags with a gradual rollout.
- `docs/decisions`: an example decision record.

TypeScript is on version 6 here, because `typescript-eslint` does not support version 7 yet.

## Break it on purpose

1. Set `BUDGET_KB` to 60 and run `pnpm run ci`.
2. Import `@sentry/react` at the top of `src/monitoring.ts`, build with a DSN, and check the budget.
3. Change `new-greeting` to 100 percent in `flags.json` and reload. No build needed.
4. Delete `flags.json`. The app still starts.

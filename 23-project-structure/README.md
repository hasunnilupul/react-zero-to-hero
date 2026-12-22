# 23: Project Structure

A small monorepo: one app (`apps/web`) and one design system package (`packages/ui`), with pnpm workspaces, a version catalog, Turborepo, and lint rules that protect the boundaries.

```
pnpm install
pnpm dev
pnpm check   # types, build and lint; run it twice and watch the cache
```

This folder is its own workspace. TypeScript 7 checks the types. The root also installs TypeScript 6, because `typescript-eslint` does not support version 7 yet.

## Break it on purpose

1. In `features/products/ProductList.tsx`, import something from `@/features/cart` and run `pnpm lint`.
2. In `app/App.tsx`, import `@/features/cart/cart.ts` directly.
3. In `apps/web`, import `@shop/ui/src/Button.tsx`. The package's `exports` field blocks it.
4. Change a color in `packages/ui/src/tokens.css` and run `pnpm check`. See which tasks run again.

## Stretch goals

- Add `apps/admin`, a second app that uses the same `@shop/ui`.
- Move `formatPrice` into its own package. When is that worth it?

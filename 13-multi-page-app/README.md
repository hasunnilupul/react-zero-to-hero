# 13: Project: A Multi-Page App with Real API Data

ShowShelf: browse, search and save TV shows, using the free [TVmaze API](https://www.tvmaze.com/api) (no key needed). It combines React Router, TanStack Query, context and custom hooks.

```
pnpm install
pnpm dev
pnpm test
```

Needs Node 22.22 or newer. Data is from TVmaze, licensed under CC BY-SA 4.0: keep the credit in the footer if you publish your version.

## Deploy

- **Vercel:** import the repo and set the root directory to `13-multi-page-app`. `vercel.json` sends every path to `index.html`.
- **Netlify:** base directory `13-multi-page-app`, build command `pnpm build`, publish directory `dist`. `public/_redirects` does the same job.

## Break it on purpose

1. Change `BASE_URL` in `src/shared/http.js` to a wrong host. Every page shows its error state after the retries.
2. Open `/shows/99999999`: a 404 becomes "Show not found" with no retry.
3. Add `throw new Error('boom')` to `FavoritesPage`. The header survives, because of the inner `errorElement`.
4. Remove `String(id)` from the detail query key, hover a card, then click it. Watch the network tab: the prefetch is wasted.
5. Delete `vercel.json`, deploy, and reload a detail page.

## Stretch goals

- Add an episodes tab (`/shows/:id/episodes` in the API) as a nested route.
- Load more automatically with an `IntersectionObserver`.
- Sort favorites by name or rating.

# 19: Forms at Scale

A three-step job application with React Hook Form and Zod: a dynamic list of projects, a file upload, accessible errors, and a server that can reject a field.

```
pnpm install
pnpm dev
pnpm test
```

`pnpm test` runs a TypeScript file directly with Node, so it needs Node 22.18 or newer. Use `taken@example.com` to see a server-side error.

## Break it on purpose

1. In `ProjectsStep`, use `index` as the key. Add three projects and remove the first.
2. In `ApplicationForm`, call `form.trigger()` with no fields. Step 1 can never be finished.
3. Remove `aria-describedby` from `Field` and listen with a screen reader.
4. Remove `z.coerce` from `yearsExperience` and run `pnpm typecheck`.

## Stretch goals

- Save the text fields to `localStorage`, so a reload does not lose them. (A file cannot be saved this way.)
- Add a review step that shows everything before sending.

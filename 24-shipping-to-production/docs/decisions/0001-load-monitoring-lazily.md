# 1. Load the monitoring library after the first render

- **Status:** accepted
- **Date:** 2026-12-22

## Context

We want error reports from real users. The monitoring library is large compared with our own code, and our budget for first-load JavaScript is 90 kB.

## Options

1. Import it at startup. Catches everything, but every visitor pays for it before seeing the page.
2. Load it with a dynamic import, and queue errors until it is ready.
3. Write our own reporter. Small, but we would lose stack traces mapped to our source.

## Decision

Option 2.

## Consequences

- The first load stays inside the budget.
- Errors in the first moments are queued in memory. If the tab closes before the library loads, they are lost. We accept that.
- If we ever need session replay from the first second, we must revisit this.

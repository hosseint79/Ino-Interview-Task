# INO Explore

A mobile-first React + TypeScript implementation of the INO Explore technical
assessment. It presents a creator feed with product discovery, URL-backed
search and filtering, infinite pagination, optimistic interactions, and
simulated live product prices.

## Quick start

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal (normally
`http://localhost:5173`).

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Type-check and create a production build. |
| `npm run lint` | Run Oxlint. |
| `npm test` | Run the Vitest suite once. |
| `npm run test:watch` | Run Vitest in watch mode. |
| `npm run storybook` | View component stories at `http://localhost:6006`. |
| `npm run build-storybook` | Generate a static Storybook build. |

## What is implemented

- A seeded Explore feed with 100 content items, 230 products, and 8 creators.
- Infinite pagination with a virtualized responsive grid, loading skeletons,
  empty results, error/retry feedback, and duplicate-page protection.
- Debounced search across caption, creator name/handle, product title, brand,
  and category. Search and category filter state are shareable URL parameters
  (`query` and `category`).
- Optimistic like and save actions with a success path and rollback on failure.
- Simulated price updates through polling and refetching the content feed
- Light and dark themes, accessible named controls, keyboard-native buttons,
- Colocated Storybook stories for the reusable shared components.

## Architecture

```text
src/
  app/                    # App composition and React Query client
  components/
    explore/              # Feed, search, category filter, pagination
    shared/               # Reusable cards, controls, states, modal
  contexts/               # Theme and modal UI context
  mock/                   # Seed data, API contract, in-memory API
  services/apis/          # React Query hooks and mutation boundaries
  test/                   # Vitest setup
  utilities/              # Debounce and small shared helpers
```

The UI depends on hooks in `src/services/apis`, rather than importing seed data
directly. `mock/explore-types.ts` defines the `ExploreApi` contract; the
in-memory implementation is therefore replaceable without rewriting the
components. An HTTP adapter would implement the same methods, forward the
provided `AbortSignal` to `fetch`, and translate non-success responses into
errors.

## State and data flow

| State type | Location | Why |
| --- | --- | --- |
| Server/domain state | React Query feed, content, saved-content, and mutation caches | Keeps fetching, pagination, retry, and cache updates in one data boundary. |
| URL/UI state | `query` and `category` search params | Makes the Explore view bookmarkable and shareable. |
| Local UI state | Search input text, modal visibility, theme, and transient visual state | Keeps short-lived interaction details close to their consumers. |

The feed query is keyed by search query and category. React Query supplies an
abort signal to the mock API, so abandoned requests are cancelled and cached
results for one filter cannot overwrite another filter's result.

## Explore behaviour

The search input waits one second after typing before updating the URL and
requesting new feed data. Category selection immediately updates the same URL
state. The feed uses TanStack Virtual to keep the DOM small while loading pages
of 20 items; an intersection observer requests the next page and a visible
fallback button remains available.

The mock API intentionally waits one second to make loading states observable.
It validates pagination, supports cancellation, and produces independent
response objects. Two deterministic mock failures are retained for verifying
rollback behaviour: liking `content-13` and saving `content-17` fail.

## Optimistic like and save

Like and save controls use `useOptimistic` so the clicked card changes
immediately. On a successful mutation, the relevant React Query cache entries
are reconciled. On failure, the visual state is restored; save rollback also
restores the affected saved-content list. The update is scoped to the affected
content item rather than rebuilding interaction state for the full feed.

## Live prices

The mock service updates a small set of prices every five seconds. The feed
query refetches every ten seconds and renders the latest prices; product cards
show a restrained direction indicator without changing layout. The mock timer
is cleared on Vite hot-module disposal.

This deliberately models polling/refetching rather than a socket subscription.
Consequently, a price refresh currently returns cloned feed entities instead of
preserving object identity for unchanged products. A production next step would
be a normalized product cache plus a subscription with explicit subscribe /
unsubscribe cleanup, so only the changed product entity is replaced.

## Tests

Vitest and React Testing Library cover the highest-value user behaviour using
accessible queries and fake timers where appropriate:

- Search debouncing and URL synchronization.
- Category selection, active state, and URL synchronization.
- Query/category forwarding to the feed API and receiving a later price value
  through the feed hook.
- Optimistic like and save success/rollback paths.
- Theme toggling and persisted theme state.

The suite is deterministic: it has no real network requests or random
failures. Current deliberate gaps are end-to-end browser coverage, a dedicated
stale-response race test, and a direct UI test for load-more/retry; these are
the next tests to add as the product grows.

## Storybook

Run `npm run storybook` to inspect the shared UI in isolation. Stories live
next to their components as `*.stories.tsx`, which keeps examples with the
component they document. Global Storybook providers supply React Query, theme,
and modal context so interactive shared components render in a representative
environment.

## Accessibility and responsive design

Interactive elements have accessible names and use native controls where
possible, which provides keyboard operation by default. Focus states are
visible, motion is reduced when the user requests it, and the grid is designed
mobile-first before expanding to desktop columns. Loading, empty, and error
states explain what is happening and offer an appropriate recovery action.

## AI assistance disclosure

AI assistance was used for implementation support, test and Storybook setup,
and documentation drafting. The generated work was reviewed and corrected for
the current project behaviour; the author owns the final code, trade-offs, and
submission.

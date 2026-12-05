# INO Explore - Working Agreement

## Project goal

Build a polished, mobile-first Explore experience for INO, a social-commerce
product. The meaningful end-to-end flow is:

1. Load a paginated feed of creator content.
2. Discover associated products.
3. Search and filter the feed.
4. Like and save content with optimistic updates and rollback on failure.
5. Receive simulated live price changes without rerendering unrelated UI.

The assessment values architecture, React/TypeScript quality, UX/design
system, state/data flow, rendering performance, tests, and documentation more
than the number of bonus features.

## Non-negotiable requirements

- Use React + TypeScript. Keep the existing Vite setup unless a change is
  clearly necessary and documented in `README.md`.
- Provide at least 20 content items, 30 products, and 8 distinct creators in
  deterministic seed data.
- A content item has creator, caption, media, publish time, counters,
  like/save state, and one or more related products.
- Product cards must be reusable and clearly distinct from creator/content UI.
  They show id, title, brand, image, price, currency, category, and stock
  status.
- Support pagination or infinite scroll (infinite scroll is preferred). Handle
  loading, empty, error, and duplicate-page states explicitly.
- Search caption, creator name, product title, and category. Debounce input;
  discard/ignore stale responses; expose search and category in URL params.
- Like and save must update immediately, then roll back if the mock request
  fails. Keep mutations scoped so unrelated feed items do not rerender.
- Simulate periodic price events. Update only price-dependent product UI,
  preserve referential identity for unchanged entities, and clean up all
  intervals/subscriptions.
- Design mobile-first, then support desktop. All interactive controls need
  accessible names, keyboard operation, visible focus, and sensible loading /
  empty / error feedback.

## Recommended architecture

Use feature-oriented modules. This is a target shape, not a reason to create
empty folders:

```text
src/
  app/                 # routing and app composition
  features/explore/    # feed, search/filter, content card
  entities/product/    # product types and reusable ProductCard
  entities/content/    # content and creator types/presentation helpers
  shared/ui/           # small reusable primitives and states
  shared/lib/          # URL, debounce, formatting, test helpers
  services/            # mock API interface + mock implementation
  store/               # narrowly scoped client state, only if needed
  styles/              # design tokens/global styles
```

Keep domain types, mock API functions, UI components, and page composition
separate. Components must not import seed data directly; depend on a small
service interface so the mock can later be replaced with HTTP without
rewriting UI.

State ownership:

- **Server/domain state:** feed pages, content entities, products, prices, and
  mutation status. Keep it centralized and normalized when it reduces update
  fan-out.
- **URL/UI state:** search query and category filter belong in URL parameters.
- **Local component state:** transient input, menus, and visual details only.

Prefer plain React state/context when it remains clear. Add a library only if
it removes real complexity; explain the trade-off in the README. Do not add a
global store merely to avoid props.

## Rendering and data-flow rules

- Make mock API latency/failure deterministic or controllable for tests.
- For request races, use cancellation, request IDs, or an equivalent guard;
  an older response must never replace a newer query's result.
- Do not mutate arrays or entity objects in place.
- Price events should replace only the changed product entity. Avoid rebuilding
  the entire feed or recreating unchanged product references.
- Use `React.memo`, `useMemo`, and `useCallback` only after identifying a
  concrete rerender boundary or unstable prop. Avoid blanket memoization.
- Use stable keys from entity IDs, never array indices for feed items.
- Do not rely on external avatar/image services for critical UI. Prefer local
  assets, data URIs, or a resilient visual fallback.

## Design and UX bar

- Define and reuse a small set of tokens for colors, spacing, type, radii, and
  shadows. Avoid one-off arbitrary styling where a token fits.
- Give product price changes a restrained visual signal; it must not shift the
  layout or obscure the current price.
- Use skeletons for initial/page loading where helpful. Error states provide a
  retry action; empty results explain how to broaden the search/filter.
- Support reduced motion for any non-essential animation.
- Verify at least a mobile viewport and a desktop viewport before handoff.

## Testing expectations

Add automated tests for the most valuable behavior, not implementation details:

1. Search/filter behavior, including stale/debounced query handling.
2. Optimistic like or save success and rollback paths.
3. A price event updates the intended product without altering unrelated data.
4. One important user-facing UI interaction (for example load-more/retry).

Use accessible queries and fake timers where needed. Keep tests deterministic:
no real timers, random failures, or network calls.

## Commands and checks

Before considering a change complete, run the applicable commands:

```bash
npm run lint
npm run build
# Add and document the test command once the test runner is introduced.
```

Also inspect the changed flow in the browser at mobile and desktop widths.
Do not silently fix, discard, or overwrite pre-existing user changes. The
current worktree may contain in-progress changes.

## README handoff checklist

Keep `README.md` practical and assessment-oriented. It must include:

- setup, run, build, lint, and test commands;
- chosen architecture and folder responsibilities;
- the mock API boundary and how it can be swapped for HTTP;
- server/domain vs URL/UI vs local state decisions;
- live-price source, cleanup, referential-stability approach, and rerender
  boundaries;
- optimistic-update failure behavior;
- test coverage and any deliberate limitations/trade-offs;
- a short disclosure of AI assistance: what was used, what was reviewed or
  corrected, and that the author owns the final implementation.

## Definition of done

The app demonstrates the full Explore flow reliably with realistic seeded data,
clear responsive states, and no console errors. Search/filter, pagination,
optimistic actions, and live price updates are all observable and testable.
The README explains the important decisions well enough to discuss them in an
interview.

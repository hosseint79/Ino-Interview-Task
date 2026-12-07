# INO Explore

This project is a React + TypeScript implementation of the INO Explore
assessment. The Explore page currently includes a replaceable Mock API layer for
feed retrieval, debounced search, category filtering, URL synchronization,
pagination, and explicit loading, empty, and error states.

## Run locally

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Search and Mock API design

The UI does not import seed data directly. The `ExploreApi` interface defines
`getExploreFeed`, which accepts pagination and search parameters and an optional
`AbortSignal`. The in-memory implementation simulates latency, cancellation,
invalid pagination errors, and independent response data. It does not expose an
HTTP endpoint or simulate HTTP status codes. An HTTP adapter can implement the
same interface, passing the signal to `fetch` and rejecting non-2xx responses.

Search matches content captions, creator names/handles, product titles, brands,
and categories. The input is debounced by 1000ms and the active query is stored
in the URL as `query`. React Query keys feed data by query and passes its
cancellation signal to the service, so responses for different searches are kept
separate. The mock supports category filtering, but the UI does not currently
expose a category filter.

The deterministic seed contains 200 content items, 230 products, and 8 creators.
The mock request includes a small latency so loading behavior can be reviewed
without introducing a backend server.

The Explore grid uses TanStack Virtual to render visible rows and a small
overscan buffer while retaining infinite pagination. Rows follow the responsive
two- or four-column layout and are recalculated when the grid is resized. This
adds a dependency and means off-screen cards are not present in the DOM.

## Scope and next integration points

This mock service is intentionally in-memory for the assessment. A production
adapter can implement the same `getExploreFeed` contract with `fetch` or a query
library. Mutation endpoints for optimistic like/save updates and the periodic
price-event subscription are the next data-layer extensions.

## AI assistance

AI assistance was used to scaffold and review the mock data-flow implementation.
The final code, behavior, trade-offs, and integration remain the author's
responsibility.

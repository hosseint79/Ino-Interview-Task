# INO Explore

This project is a React + TypeScript implementation of the INO Explore
assessment. The Explore page currently includes a replaceable Mock API layer
for feed retrieval, debounced search, category filtering, URL synchronization,
pagination, and explicit loading, empty, and error states.

## Run locally

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Search and Mock API design

The UI does not import seed data directly. It calls
`src/services/mock-explore-api.ts`, whose `getExploreFeed` contract accepts
`page`, `pageSize`, `query`, `category`, and an optional `AbortSignal`. This is
the boundary to replace with a real HTTP client later; the Explore components
do not need to change when that happens.

Search matches content captions, creator names/handles, product titles,
brands, and categories. The input is debounced by 300ms and the active query
is stored in the URL as `q`; category is stored as `category`. Requests are
cancelled and guarded by a request id so an older response cannot replace a
newer search. Load-more results are deduplicated by content id.

The deterministic seed contains 20 content items, 30 products, and 8 creators.
The mock request includes a small latency so loading behavior can be reviewed
without introducing a backend server.

## Scope and next integration points

This mock service is intentionally in-memory for the assessment. A production
adapter can implement the same `getExploreFeed` contract with `fetch` or a
query library. Mutation endpoints for optimistic like/save updates and the
periodic price-event subscription are the next data-layer extensions.

## AI assistance

AI assistance was used to scaffold and review the mock data-flow implementation.
The final code, behavior, trade-offs, and integration remain the author's
responsibility.

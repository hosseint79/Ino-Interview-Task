import { ExploreSearch } from './explore-search/explore-search'
import { Skeleton } from '../shared/skeleton/skeleton'
import { useEffect, useRef } from 'react'
import { useExploreFeed } from './use-explore-feed'
import { useSearchParams } from 'react-router-dom'

const Explore = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''
  const {
    data,
    isPending,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useExploreFeed(query)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (
      !sentinel ||
      !hasNextPage ||
      isFetching ||
      isFetchNextPageError ||
      typeof IntersectionObserver === 'undefined'
    )
      return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void fetchNextPage()
      },
      { rootMargin: '200px' },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetching, isFetchNextPageError])

  const items = data?.pages.flatMap(page => page.items) ?? []

  return (
    <div className="w-full">
      <div className="sticky top-0 z-10 bg-background-primary/95 py-3 backdrop-blur-sm">
        <ExploreSearch />
      </div>
      <div className="grid grid-cols-3 gap-3 pt-4 pb-8 md:grid-cols-4">
        {items.map(item => (
          <article
            key={item.id}
            className="min-h-[300px] rounded-xl p-3 text-black"
            style={{ backgroundColor: item.mediaColor }}
          >
            <p className="font-semibold">{item.creator.name}</p>
            <p>{item.caption}</p>
          </article>
        ))}
        {(isPending || isFetchingNextPage) &&
          Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} className="h-[300px] w-full" />
          ))}
      </div>
      {isPending && <p role="status">Loading content…</p>}
      {isError && !data && (
        <div role="alert">
          Could not load content.{' '}
          <button className="underline" onClick={() => void refetch()}>
            Try again
          </button>
        </div>
      )}
      {data && items.length === 0 && <p>No content found.</p>}
      {isFetchNextPageError && <p role="alert">Could not load more content.</p>}
      {hasNextPage && (
        <button
          className="mb-6 underline"
          disabled={isFetching}
          onClick={() => void fetchNextPage()}
        >
          {isFetchingNextPage
            ? 'Loading…'
            : isFetchNextPageError
            ? 'Try again'
            : 'Load more'}
        </button>
      )}
      <div ref={sentinelRef} aria-hidden="true" />
    </div>
  )
}

export { Explore }

import { ExploreHeader } from './explore-header/explore-header'
import { Skeleton } from '../shared/skeleton/skeleton'
import { useEffect, useRef } from 'react'
import { useExploreFeed } from './use-explore-feed'
import { useSearchParams } from 'react-router-dom'
import { ContentCard } from '../shared/content-card/content-card'
import { Container } from '../shared/container/container'

const Explore = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''
  const category = searchParams.get('category') ?? ''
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
  } = useExploreFeed(query, category)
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

  console.log('Explore items:', items)

  return (
    <div className="w-full">
      <ExploreHeader />
      <Container>
        <div className="grid-cols-2 grid gap-3 pt-4 pb-8 md:grid-cols-4">
          {items.map(item => {
            const product = item.products[0]
            return (
              <ContentCard
                key={item.id}
                contentId={item.id}
                productId={product?.id}
                creatorName={item.creator.name}
                publishedAt={item.publishedAt}
                caption={item.caption}
                price={product ? product.price : undefined}
                currency={product?.currency}
                likeCount={item.likeCount}
                saveCount={item.saveCount}
                isLiked={item.isLiked}
                isSaved={item.isSaved}
              />
            )
          })}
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
        {data && items.length === 0 && (
          <p>No content found. Try another category or search.</p>
        )}
        {isFetchNextPageError && (
          <p role="alert">Could not load more content.</p>
        )}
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
      </Container>
    </div>
  )
}

export { Explore }

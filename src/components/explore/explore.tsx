import { ExploreHeader } from './explore-header/explore-header'
import { useExploreHook } from './explore.hooks'
import { Container } from '../shared/container/container'
import { ExploreError, ExploreEmpty } from './explore.feedbacks'
import { ExploreLoadMore } from './explore-load-more/explore-load-more'
import { ExploreGrid } from './explore-grid/explore-grid'

const Explore = () => {
  const {
    items,
    sentinelRef,
    data,
    isPending,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useExploreHook()

  return (
    <div className="w-full">
      <ExploreHeader />
      <Container>
        <ExploreGrid
          items={items}
          isLoading={isPending || isFetchingNextPage}
        />
        {isError && !data && <ExploreError onRetry={() => void refetch()} />}
        {data && items.length === 0 && <ExploreEmpty />}
        {(hasNextPage || isFetchNextPageError) && (
          <ExploreLoadMore
            isFetching={isFetching}
            isLoading={isFetchingNextPage}
            isError={isFetchNextPageError}
            onLoadMore={() => void fetchNextPage()}
          />
        )}
        <div ref={sentinelRef} aria-hidden="true" />
      </Container>
    </div>
  )
}

export { Explore }

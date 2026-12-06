import { Spinner } from '../../shared/spinner/spinner'
import type { ExploreLoadMoreProps } from './explore-load-more.types'

const ExploreLoadMore = (properties: ExploreLoadMoreProps) => {
  const { isFetching, isLoading, isError, onLoadMore } = properties

  return (
    <div className="flex flex-col items-center gap-3 pb-6">
      {isError && <p role="alert">Could not load more content.</p>}
      <button
        type="button"
        className="body-sm-m inline-flex min-h-11 min-w-36 items-center justify-center gap-2 rounded-full border border-border-secondary bg-background-secondary px-6 text-text-primary transition-colors hover:bg-primary-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none"
        disabled={isFetching}
        onClick={onLoadMore}
      >
        {isLoading && <Spinner />}
        {isLoading ? 'Loading…' : isError ? 'Try again' : 'Load more'}
      </button>
    </div>
  )
}

export { ExploreLoadMore }

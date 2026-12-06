import { Skeleton } from '../shared/skeleton/skeleton'
import { Spinner } from '../shared/spinner/spinner'

const ExploreLoading = () => {
  return Array.from({ length: 8 }, (_, index) => (
    <Skeleton key={index} className="h-[300px] w-full" />
  ))
}

const ExploreLoadingStatus = () => (
  <p
    role="status"
    className="flex pb-8 justify-center w-full items-center gap-2 text-text-secondary"
  >
    <Spinner />
  </p>
)

const ExploreError = ({ onRetry }: { onRetry: () => void }) => (
  <div role="alert">
    Could not load content.{' '}
    <button type="button" className="underline" onClick={onRetry}>
      Try again
    </button>
  </div>
)

const ExploreEmpty = () => (
  <p>No content found. Try another category or search.</p>
)

export { ExploreLoading, ExploreLoadingStatus, ExploreError, ExploreEmpty }

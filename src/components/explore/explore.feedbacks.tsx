import { Skeleton } from '../shared/skeleton/skeleton'
import { Spinner } from '../shared/spinner/spinner'
import {
  ArrowClockwiseIcon,
  MagnifyingGlassIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'

const ExploreLoading = () => {
  return Array.from({ length: 8 }, (_, index) => (
    <Skeleton key={index} className="aspect-square w-full" />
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
  <div
    role="alert"
    className="flex flex-col items-center rounded-2xl border border-border-secondary bg-background-secondary px-5 py-10 text-center sm:py-12"
  >
    <span
      aria-hidden="true"
      className="grid h-14 w-14 place-items-center rounded-2xl bg-danger-50 text-danger-500"
    >
      <WarningCircleIcon size={28} weight="duotone" />
    </span>
    <h2 className="body-md-s mt-4 text-text-primary">
      Couldn't load your feed
    </h2>
    <p className="body-sm-r mt-2 max-w-xs text-text-secondary">
      Something went wrong. Please try again.
    </p>
    <button
      type="button"
      className="body-sm-m mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-border-primary bg-background-primary px-5 text-text-primary transition-colors hover:border-primary-400 hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 motion-reduce:transition-none"
      onClick={onRetry}
    >
      <ArrowClockwiseIcon size={16} aria-hidden="true" /> Try again
    </button>
  </div>
)

const ExploreEmpty = () => (
  <div className="flex flex-col items-center rounded-2xl border border-border-secondary bg-background-secondary px-5 py-10 text-center sm:py-12">
    <span
      aria-hidden="true"
      className="grid h-14 w-14 place-items-center rounded-2xl border border-border-secondary bg-background-primary text-primary-500"
    >
      <MagnifyingGlassIcon size={27} weight="duotone" />
    </span>
    <h2 className="body-md-s mt-4 text-text-primary">No results found</h2>
    <p className="body-sm-r mt-2 max-w-xs text-text-secondary">
      Try another search or choose a different category.
    </p>
  </div>
)

export { ExploreLoading, ExploreLoadingStatus, ExploreError, ExploreEmpty }

import { Skeleton } from '../../shared/skeleton/skeleton'
import { BookmarkSimpleIcon, ArrowRightIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

const ProfileMarksLoading = () => {
  return (
    <div
      role="status"
      className="mt-4 grid grid-cols-2 gap-3 pb-3 md:grid-cols-4"
    >
      <span className="sr-only">Loading marks…</span>
      {['first', 'second', 'third', 'fourth'].map(id => (
        <div
          key={id}
          aria-hidden="true"
          className="min-w-0 overflow-hidden rounded-2xl border border-border-secondary bg-background-secondary"
        >
          <Skeleton className="aspect-square w-full rounded-none" />
        </div>
      ))}
    </div>
  )
}

const ProfileMarksEmpty = () => {
  return (
    <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-border-secondary bg-background-secondary px-5 py-10 text-center sm:py-12">
      <div
        aria-hidden="true"
        className="grid h-14 w-14 place-items-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-500"
      >
        <BookmarkSimpleIcon size={28} weight="duotone" />
      </div>
      <h3 className="body-md-s mt-4 text-text-primary">
        Your collection starts here
      </h3>
      <p className="body-sm-r mt-2 max-w-xs text-text-secondary">
        Save the things you love in Explore and find them here later.
      </p>
      <Link
        to="/explore"
        className="body-sm-m mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary-100 px-5 text-primary-700 hover:bg-primary-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
      >
        Explore content <ArrowRightIcon size={16} aria-hidden="true" />
      </Link>
    </div>
  )
}

const ProfileMarksError = ({ onRetry }: { onRetry: () => void }) => {
  return (
    <div role="alert" className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-border-secondary bg-background-secondary px-5 py-10 text-center sm:py-12">
      <div aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-2xl bg-danger-50 text-danger-500">
        <WarningCircleIcon size={28} weight="duotone" />
      </div>
      <h3 className="body-md-s mt-4 text-text-primary">Couldn't load your marks</h3>
      <p className="body-sm-r mt-2 max-w-xs text-text-secondary">Something went wrong. Please try again.</p>
      <button type="button" onClick={onRetry} className="body-sm-m mt-5 inline-flex min-h-11 items-center rounded-full bg-primary-100 px-5 text-primary-700 hover:bg-primary-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500">
        Try again
      </button>
    </div>
  )
}

export { ProfileMarksLoading, ProfileMarksEmpty, ProfileMarksError }

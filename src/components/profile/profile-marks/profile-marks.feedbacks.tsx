import { Skeleton } from '../../shared/skeleton/skeleton'
import {
  BookmarkSimpleIcon,
  ArrowRightIcon,
  SparkleIcon,
  WarningCircleIcon,
} from '@phosphor-icons/react'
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
    <div className="relative mt-4 flex flex-col items-center overflow-hidden rounded-2xl border border-border-secondary bg-background-secondary px-4 py-6 text-center sm:px-5 sm:py-12">
      <div
        aria-hidden="true"
        className="relative mb-1 grid h-16 w-16 place-items-center sm:h-20 sm:w-20"
      >
        <span className="relative grid h-12 w-12 place-items-center rounded-2xl border border-border-secondary bg-background-primary text-primary-500 shadow-soft sm:h-14 sm:w-14">
          <BookmarkSimpleIcon size={27} weight="duotone" />
        </span>
        <SparkleIcon
          size={20}
          weight="fill"
          className="absolute right-0 top-0 text-warning-500"
        />
      </div>
      <h3 className="body-sm-m mt-2 text-text-primary sm:body-md-s sm:mt-3">
        Your collection starts here
      </h3>
      <p className="body-sm-r mt-2 max-w-xs text-xs text-text-secondary sm:text-sm">
        Save the things you love in Explore and find them here later.
      </p>
      <Link
        to="/explore"
        className="body-sm-m group mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-border-secondary bg-background-primary px-5 text-text-primary shadow-soft transition-colors hover:border-primary-400 hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 motion-reduce:transition-none sm:mt-6"
      >
        Explore content{' '}
        <ArrowRightIcon
          size={16}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
        />
      </Link>
    </div>
  )
}

const ProfileMarksError = ({ onRetry }: { onRetry: () => void }) => {
  return (
    <div
      role="alert"
      className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-border-secondary bg-background-secondary px-5 py-10 text-center sm:py-12"
    >
      <div
        aria-hidden="true"
        className="grid h-14 w-14 place-items-center rounded-2xl bg-danger-50 text-danger-500"
      >
        <WarningCircleIcon size={28} weight="duotone" />
      </div>
      <h3 className="body-md-s mt-4 text-text-primary">
        Couldn't load your marks
      </h3>
      <p className="body-sm-r mt-2 max-w-xs text-text-secondary">
        Something went wrong. Please try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="body-sm-m mt-5 inline-flex min-h-11 items-center rounded-full bg-primary-100 px-5 text-primary-700 hover:bg-primary-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
      >
        Try again
      </button>
    </div>
  )
}

export { ProfileMarksLoading, ProfileMarksEmpty, ProfileMarksError }

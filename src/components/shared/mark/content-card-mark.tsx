import { BookmarkSimpleIcon } from '@phosphor-icons/react'
import { useContentCardMark } from './content-card-mark.hooks'
import type { MarkProperties } from './content-card-mark.types'

const Mark = (properties: MarkProperties) => {
  const { contentId, isSaved, saveCount, compact = false } = properties

  const { optimistic, toggle, isError } = useContentCardMark({
    contentId,
    isSaved,
    saveCount,
  })

  return (
    <div className={`absolute z-20 flex flex-col items-end ${compact ? 'right-0 top-0 sm:right-2 sm:top-2' : 'right-2 top-2'}`}>
      <button
        type="button"
        aria-label={optimistic.isSaved ? 'Remove from saved' : 'Save'}
        aria-pressed={optimistic.isSaved}
        onClick={toggle}
        className="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        <span className={`grid place-items-center rounded-full border border-white/30 bg-slate-900/75 shadow-sm backdrop-blur-sm ${compact ? 'size-6 sm:size-8' : 'size-8'}`}>
          <BookmarkSimpleIcon
            size={17}
            weight={optimistic.isSaved ? 'fill' : 'regular'}
            className={compact ? 'size-3.5 text-sky-300 sm:size-[17px]' : 'text-sky-300'}
            aria-hidden="true"
          />
        </span>
      </button>
      {isError && (
        <span
          role="alert"
          className="body-xs-r rounded bg-black/80 px-2 py-1 text-white"
        >
          Could not save. Try again.
        </span>
      )}
    </div>
  )
}

export { Mark }

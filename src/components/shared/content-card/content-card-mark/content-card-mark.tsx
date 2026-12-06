import { BookmarkSimpleIcon } from '@phosphor-icons/react'
import { useContentCardMark } from './content-card-mark.hooks'
import type { MarkProperties } from './content-card-mark.types'

const Mark = (properties: MarkProperties) => {
  const { contentId, isSaved, saveCount } = properties

  const { optimistic, toggle, isError } = useContentCardMark({
    contentId,
    isSaved,
    saveCount,
  })

  return (
    <div className="absolute right-2 top-2 z-20 flex flex-col items-end">
      <button
        type="button"
        aria-label={optimistic.isSaved ? 'Remove from saved' : 'Save'}
        aria-pressed={optimistic.isSaved}
        onClick={toggle}
        className="flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full text-white enabled:hover:text-primary-200"
      >
        <BookmarkSimpleIcon
          size={20}
          weight={optimistic.isSaved ? 'fill' : 'regular'}
          aria-hidden="true"
        />
        <span className="body-xs-m">{optimistic.saveCount}</span>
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

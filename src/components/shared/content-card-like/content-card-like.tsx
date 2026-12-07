import { HeartIcon } from '@phosphor-icons/react'
import { useContentCardLike } from './content-card-like.hooks'
import type { LikeProperties } from './content-card-like.types'

const Like = (properties: LikeProperties) => {
  const { contentId, isLiked, likeCount, compact = false } = properties
  const { optimistic, toggle, isError } = useContentCardLike({
    contentId,
    isLiked,
    likeCount,
  })

  return (
    <div>
      <button
        type="button"
        aria-label={optimistic.isLiked ? 'Unlike' : 'Like'}
        aria-pressed={optimistic.isLiked}
        onClick={toggle}
        className="group flex items-center justify-center gap-1 rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger-500"
      >
        <HeartIcon
          size={21}
          weight={optimistic.isLiked ? 'fill' : 'regular'}
          className={
            compact
              ? 'size-4 text-danger-500 group-hover:text-danger-600 sm:size-[21px]'
              : 'text-danger-500 group-hover:text-danger-600'
          }
          aria-hidden="true"
        />
        <span
          className={
            compact ? 'text-[10px] font-medium sm:body-xs-m' : 'body-xs-m'
          }
        >
          {optimistic.likeCount}
        </span>
      </button>
      {isError && (
        <span role="alert" className="body-xs-r text-white">
          Could not update like. Try again.
        </span>
      )}
    </div>
  )
}

export { Like }

import { ImageIcon, PlayCircleIcon } from '@phosphor-icons/react'
import { memo } from 'react'
import { useContentModal } from '../../../contexts/content-modal/use-content-modal'
import { ContentCardPrice } from './content-card-price/content-card-price'
import type { ContentCardProperties } from './content-card.types'
import { Like } from '../content-card-like/content-card-like'
import { Mark } from '../content-card-mark/content-card-mark'
import { LazyImage } from '../lazy-image/lazy-image'
import { VideoPlayer } from '../video-player/video-player'

const ContentCard = memo((properties: ContentCardProperties) => {
  const {
    item,
    contentId,
    imageUrl,
    imageAlt = '',
    mediaType,
    price,
    currency,
    caption,
    likeCount = 0,
    saveCount = 0,
    isLiked = false,
    isSaved = false,
  } = properties

  const openContent = useContentModal()

  return (
    <div className="overflow-hidden rounded-2xl border border-border-secondary bg-background-secondary text-text-primary shadow-soft">
      <div className="relative isolate aspect-square overflow-hidden bg-violet-50 text-white">
        <button
          type="button"
          onClick={() => openContent(item)}
          aria-label={`View ${caption}`}
          className="absolute inset-0 z-10 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
        />
        {imageUrl && mediaType === 'video' ? (
          <VideoPlayer
            src={imageUrl}
            ariaLabel={imageAlt || `Video: ${caption}`}
            className="absolute inset-0 h-full w-full object-cover"
            preload="metadata"
          />
        ) : imageUrl ? (
          <LazyImage
            src={imageUrl}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full items-center justify-center text-white/50"
            aria-label="Image unavailable"
            role="img"
          >
            <ImageIcon size={40} weight="light" aria-hidden="true" />
          </div>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20"
          aria-hidden="true"
        />
        {price !== undefined && currency && (
          <ContentCardPrice price={price} currency={currency} />
        )}
        <Mark
          contentId={contentId}
          isSaved={isSaved}
          saveCount={saveCount}
          compact
        />
        <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3">
          <div className="flex w-full items-center justify-between gap-1">
            <div className="relative z-20 mb-2">
              <Like
                contentId={contentId}
                isLiked={isLiked}
                likeCount={likeCount}
                compact
              />
            </div>
            {mediaType === 'video' && (
              <span
                className="flex min-h-11 min-w-7 items-center justify-center"
                title="Video"
              >
                <PlayCircleIcon size={22} weight="fill" aria-hidden="true" />
                <span className="sr-only">Video content</span>
              </span>
            )}
          </div>
          <div className="h-8 sm:h-10">
            <p className="body-xs-r line-clamp-2 whitespace-pre-wrap leading-4 text-white sm:body-sm-r sm:leading-5">
              {caption}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
})

export { ContentCard }

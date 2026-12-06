import { BookmarkSimpleIcon, HeartIcon, ImageIcon } from '@phosphor-icons/react'
import { useEffect, useRef, type ReactNode } from 'react'

type ContentCardProps = {
  imageUrl?: string
  imageAlt?: string
  creatorName: string
  avatarUrl?: string
  price?: number
  currency?: string
  publishedAt: string
  caption: string
  likeCount?: number
  saveCount?: number
  isLiked?: boolean
  isSaved?: boolean
  onLike?: () => void
  onSave?: () => void
  products?: ReactNode
}

const ContentCard = ({
  imageUrl, imageAlt = '', price, currency, caption,
  likeCount = 0, saveCount = 0, isLiked = false, isSaved = false,
  onLike, onSave, products,
}: ContentCardProps) => {
  const priceRef = useRef<HTMLDivElement>(null)
  const previousPrice = useRef(price)

  useEffect(() => {
    const changed = previousPrice.current !== undefined && price !== undefined && previousPrice.current !== price
    previousPrice.current = price
    if (!changed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animation = priceRef.current?.animate(
      [{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }, { backgroundColor: 'rgba(108, 36, 202, 0.9)' }, { backgroundColor: 'rgba(0, 0, 0, 0.6)' }],
      { duration: 900, easing: 'ease-in-out' },
    )
    return () => animation?.cancel()
  }, [price])

  return (
    <article className="overflow-hidden rounded-2xl border border-border-secondary bg-background-secondary text-text-primary shadow-soft">
      <div className="relative aspect-square overflow-hidden bg-primary-900 text-white">
        {imageUrl ? (
          <img src={imageUrl} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-white/50" aria-label="Image unavailable" role="img">
            <ImageIcon size={40} weight="light" aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" aria-hidden="true" />
        {price !== undefined && currency && (
          <div ref={priceRef} className="body-xs-s absolute left-3 top-3 max-w-[calc(100%-5rem)] truncate rounded-full bg-black/60 px-3 py-1.5 text-white backdrop-blur-sm">
            {new Intl.NumberFormat('en', { style: 'currency', currency }).format(price)}
          </div>
        )}
        <button type="button" aria-label={isSaved ? 'Remove from saved' : 'Save'} aria-pressed={isSaved} onClick={onSave} disabled={!onSave} className="absolute right-2 top-2 flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full text-white enabled:hover:text-primary-200 disabled:opacity-80">
          <BookmarkSimpleIcon size={20} weight={isSaved ? 'fill' : 'regular'} aria-hidden="true" />
          <span className="body-xs-m">{saveCount}</span>
        </button>
        <div className="absolute inset-x-0 bottom-0 p-3">
          <div className="flex items-center gap-1">
            <button type="button" aria-label={isLiked ? 'Unlike' : 'Like'} aria-pressed={isLiked} onClick={onLike} disabled={!onLike} className="flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full text-white enabled:hover:text-primary-200 disabled:opacity-70">
              <HeartIcon size={21} weight={isLiked ? 'fill' : 'regular'} aria-hidden="true" />
              <span className="body-xs-m">{likeCount}</span>
            </button>
          </div>
          <div className="h-10">
            <p className="body-sm-r line-clamp-2 whitespace-pre-wrap leading-5 text-white">{caption}</p>
          </div>
        </div>
      </div>
      {products && <div className="border-t border-border-secondary p-4">{products}</div>}
    </article>
  )
}

export { ContentCard }
export type { ContentCardProps }

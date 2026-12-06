import { CaretDownIcon, CaretUpIcon, XIcon } from '@phosphor-icons/react'
import { useQuery } from '@tanstack/react-query'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import { useExploreFeed } from '../../../services/apis/explore/explore.api'
import { mockExploreApi } from '../../../services/mock-explore-api'
import { ContentReel } from './content-reel/content-reel'
import { useReelNavigation } from './use-reel-navigation'
import './content-modal.css'

const ContentModal = ({ initialContentId, onClose }: { initialContentId: string; onClose: () => void }) => {
  const location = useLocation()
  const [contentId, setContentId] = useState(initialContentId)
  const isExplore = location.pathname === '/explore'
  const params = new URLSearchParams(location.search)
  const {
    data,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useExploreFeed(params.get('query') ?? '', params.get('category') ?? '')
  const feedItems = useMemo(
    () => data?.pages.flatMap(page => page.items) ?? [],
    [data],
  )
  const { data: selectedItem, isPending: isContentPending, isError: isContentError, refetch: refetchContent } = useQuery({
    queryKey: ['content', contentId],
    queryFn: ({ signal }) => mockExploreApi.getContent(contentId!, signal),
    enabled: Boolean(contentId) && (!isExplore || !feedItems.some(item => item.id === contentId)),
  })
  const items = useMemo(() => {
    if (!isExplore) return selectedItem ? [selectedItem] : []
    if (feedItems.some(item => item.id === contentId)) return feedItems
    return selectedItem ? [selectedItem] : []
  }, [feedItems, selectedItem, contentId, isExplore])
  const dialogRef = useRef<HTMLDivElement>(null)
  const [isClosing, setIsClosing] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const close = () => {
    if (closeTimer.current) return
    const finish = onClose
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish()
      return
    }
    setIsClosing(true)
    closeTimer.current = setTimeout(finish, 180)
  }
  const loadMore = useCallback(() => {
    void fetchNextPage()
  }, [fetchNextPage])
  const reelsRef = useReelNavigation({
    items,
    contentId,
    enabled: isExplore,
    canLoadMore: Boolean(
      hasNextPage && !isFetchingNextPage && !isFetchNextPageError,
    ),
    onVisibleContent: setContentId,
    onLoadMore: loadMore,
  })

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current?.focus()
    return () => {
      clearTimeout(closeTimer.current)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') close()
    if (event.key !== 'Tab') return

    const focusable = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    )
    if (!focusable.length) {
      event.preventDefault()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (
      event.shiftKey &&
      (document.activeElement === first ||
        document.activeElement === event.currentTarget)
    ) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const scrollReel = (direction: number) => {
    const container = reelsRef.current
    if (container) container.scrollBy({ top: direction * container.clientHeight, behavior: 'smooth' })
  }

  return createPortal(
    <div className={`content-modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black sm:bg-black/75 sm:p-6 ${isClosing ? 'is-closing' : ''}`} onClick={event => { if (event.target === event.currentTarget) close() }}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Content details"
        tabIndex={-1}
        className="content-modal-panel relative flex h-full w-full flex-col overflow-hidden bg-background-primary outline-none sm:h-[min(90vh,850px)] sm:max-w-2xl sm:rounded-2xl"
        onKeyDown={handleKeyDown}
      >
        <div className="absolute left-2 top-2 z-20">
          <button
            type="button"
            onClick={close}
            aria-label="Close content details"
            className="flex size-11 items-center justify-center rounded-full bg-black/50 text-white focus-visible:outline-2 focus-visible:outline-primary-500"
          >
            <XIcon size={22} />
          </button>
        </div>
        {isFetchingNextPage && (
          <p role="status" className="body-xs-r px-4">
            Loading more content…
          </p>
        )}
        {isFetchNextPageError && (
          <p role="alert" className="body-xs-r px-4 text-danger-600">
            Could not load more content. Try next again.
          </p>
        )}
        {items.length > 0 ? (
          <div
            ref={reelsRef}
            className="h-full min-h-0 w-full snap-y snap-mandatory overflow-y-auto bg-black"
          >
            {items.map(item => (
              <ContentReel key={item.id} item={item} />
            ))}
            {isFetchNextPageError && (
              <button
                type="button"
                className="absolute bottom-4 left-4 rounded bg-black/80 p-2 text-white"
                onClick={() => void fetchNextPage()}
              >
                Try loading more
              </button>
            )}
          </div>
        ) : isContentError ? (
          <div role="alert" className="m-auto text-center"><p>Could not load content.</p><button type="button" className="mt-3 underline" onClick={() => void refetchContent()}>Try again</button></div>
        ) : (
          <p role="status" className="m-auto">{isContentPending ? 'Loading content…' : 'Content unavailable.'}</p>
        )}
        {isExplore && items.length > 1 && <div className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2 sm:flex">
          <button type="button" aria-label="Previous content" onClick={() => scrollReel(-1)} className="flex size-11 items-center justify-center rounded-full bg-black/60 text-white focus-visible:outline-2 focus-visible:outline-white"><CaretUpIcon size={22} /></button>
          <button type="button" aria-label="Next content" onClick={() => scrollReel(1)} className="flex size-11 items-center justify-center rounded-full bg-black/60 text-white focus-visible:outline-2 focus-visible:outline-white"><CaretDownIcon size={22} /></button>
        </div>}
      </div>
    </div>,
    document.body,
  )
}

export { ContentModal }

import { ExploreSearch } from './explore-search/explore-search'
import { Skeleton } from '../shared/skeleton/skeleton'
import { useEffect, useRef, useState } from 'react'
import { useExploreFeed } from './use-explore-feed'
import { useSearchParams } from 'react-router-dom'
import { mockExploreApi } from '../../services/mock-explore-api'

type InteractionOverride = {
  likeCount?: number
  isLiked?: boolean
  saveCount?: number
  isSaved?: boolean
}

const Explore = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''
  const {
    data,
    isPending,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useExploreFeed(query)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [interactions, setInteractions] = useState<Record<string, InteractionOverride>>({})
  const [pendingAction, setPendingAction] = useState<string | null>(null)
  const [livePrices, setLivePrices] = useState<Record<string, number>>({})

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (
      !sentinel ||
      !hasNextPage ||
      isFetching ||
      isFetchNextPageError ||
      typeof IntersectionObserver === 'undefined'
    )
      return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void fetchNextPage()
      },
      { rootMargin: '200px' },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetching, isFetchNextPageError])

  useEffect(() => mockExploreApi.subscribeToPriceEvents(event => {
    setLivePrices(previous => ({ ...previous, [event.productId]: event.price }))
  }), [])

  const items = data?.pages.flatMap(page => page.items) ?? []

  const toggleLike = async (itemId: string, liked: boolean, likeCount: number) => {
    if (pendingAction) return
    const nextLiked = !liked
    const previousInteraction = interactions[itemId]
    setInteractions(previous => ({
      ...previous,
      [itemId]: {
        ...previous[itemId],
        isLiked: nextLiked,
        likeCount: Math.max(0, likeCount + (nextLiked ? 1 : -1)),
      },
    }))
    setPendingAction(`${itemId}:like`)
    try {
      const result = await mockExploreApi.toggleLike(itemId, nextLiked)
      setInteractions(previous => ({ ...previous, [itemId]: { ...previous[itemId], ...result } }))
    } catch {
      setInteractions(previousState => {
        const next = { ...previousState }
        if (previousInteraction) next[itemId] = previousInteraction
        else delete next[itemId]
        return next
      })
    } finally {
      setPendingAction(null)
    }
  }

  const toggleSave = async (itemId: string, saved: boolean, saveCount: number) => {
    if (pendingAction) return
    const nextSaved = !saved
    const previousInteraction = interactions[itemId]
    setInteractions(previous => ({
      ...previous,
      [itemId]: {
        ...previous[itemId],
        isSaved: nextSaved,
        saveCount: Math.max(0, saveCount + (nextSaved ? 1 : -1)),
      },
    }))
    setPendingAction(`${itemId}:save`)
    try {
      const result = await mockExploreApi.toggleSave(itemId, nextSaved)
      setInteractions(previous => ({ ...previous, [itemId]: { ...previous[itemId], ...result } }))
    } catch {
      setInteractions(previousState => {
        const next = { ...previousState }
        if (previousInteraction) next[itemId] = previousInteraction
        else delete next[itemId]
        return next
      })
    } finally {
      setPendingAction(null)
    }
  }

  return (
    <div className="w-full">
      <div className="sticky top-0 z-10 bg-background-primary/95 py-3 backdrop-blur-sm">
        <ExploreSearch />
      </div>
      <div className="grid grid-cols-3 gap-3 pt-4 pb-8 md:grid-cols-4">
        {items.map(item => {
          const interaction = interactions[item.id] ?? {}
          const liked = interaction.isLiked ?? item.isLiked
          const saved = interaction.isSaved ?? item.isSaved
          const likeCount = interaction.likeCount ?? item.likeCount
          const saveCount = interaction.saveCount ?? item.saveCount

          return (
            <article
              key={item.id}
              className="min-h-[300px] rounded-xl p-3 text-black"
              style={{ backgroundColor: item.mediaColor }}
            >
              <p className="font-semibold">{item.creator.name}</p>
              <p>{item.caption}</p>
              <p>{item.mediaType} · {new Date(item.publishedAt).toLocaleDateString()}</p>

              <div className="mt-2 flex gap-2">
                <button type="button" disabled={pendingAction !== null} onClick={() => void toggleLike(item.id, liked, likeCount)}>
                  {liked ? 'Unlike' : 'Like'}: {likeCount}
                </button>
                <button type="button" disabled={pendingAction !== null} onClick={() => void toggleSave(item.id, saved, saveCount)}>
                  {saved ? 'Unsave' : 'Save'}: {saveCount}
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {item.products.map(product => (
                  <div key={product.id} className="min-w-[140px] bg-white/70 p-2">
                    <p className="font-semibold">{product.title}</p>
                    <p>{product.brand}</p>
                    <p>{product.category}</p>
                    <p>{livePrices[product.id] ?? product.price} {product.currency}</p>
                    <p>{product.stockStatus}</p>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
        {(isPending || isFetchingNextPage) &&
          Array.from({ length: 8 }, (_, index) => (
            <Skeleton key={index} className="h-[300px] w-full" />
          ))}
      </div>
      {isPending && <p role="status">Loading content…</p>}
      {isError && !data && (
        <div role="alert">
          Could not load content.{' '}
          <button className="underline" onClick={() => void refetch()}>
            Try again
          </button>
        </div>
      )}
      {data && items.length === 0 && <p>No content found.</p>}
      {isFetchNextPageError && <p role="alert">Could not load more content.</p>}
      {hasNextPage && (
        <button
          className="mb-6 underline"
          disabled={isFetching}
          onClick={() => void fetchNextPage()}
        >
          {isFetchingNextPage
            ? 'Loading…'
            : isFetchNextPageError
            ? 'Try again'
            : 'Load more'}
        </button>
      )}
      <div ref={sentinelRef} aria-hidden="true" />
    </div>
  )
}

export { Explore }

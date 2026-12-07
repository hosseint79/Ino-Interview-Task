import { useEffect, useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useExploreFeed } from '../../services/apis/explore/explore.api'

export const useExploreHook = () => {
  const [searchParams] = useSearchParams()
  const feed = useExploreFeed(
    searchParams.get('query') ?? '',
    searchParams.get('category') ?? '',
  )
  const { hasNextPage, isFetching, isFetchNextPageError, fetchNextPage } = feed
  const sentinelRef = useRef<HTMLDivElement>(null)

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
      { rootMargin: '800px' },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [fetchNextPage, hasNextPage, isFetching, isFetchNextPageError])

  const items = useMemo(
    () => feed.data?.pages.flatMap(page => page.items) ?? [],
    [feed.data],
  )

  return { ...feed, items, sentinelRef }
}

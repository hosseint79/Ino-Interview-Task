import { useEffect, useRef } from 'react'
import type { ExploreItem } from '../../../services/explore-types'

type ReelNavigationOptions = {
  items: ExploreItem[]
  contentId: string | undefined
  enabled: boolean
  canLoadMore: boolean
  onVisibleContent: (id: string) => void
  onLoadMore: () => void
}

const useReelNavigation = ({ items, contentId, enabled, canLoadMore, onVisibleContent, onLoadMore }: ReelNavigationOptions) => {
  const reelsRef = useRef<HTMLDivElement>(null)
  const initialPositioned = useRef(false)
  const index = items.findIndex(item => item.id === contentId)

  useEffect(() => {
    const container = reelsRef.current
    if (!container || index < 0 || initialPositioned.current) return
    container.scrollTop = index * container.clientHeight
    initialPositioned.current = true
  }, [index])

  useEffect(() => {
    const container = reelsRef.current
    if (!container || !enabled || !initialPositioned.current || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const id = (entry.target as HTMLElement).dataset.contentId
        if (!id) continue
        if (id !== contentId) onVisibleContent(id)
        if (items.findIndex(item => item.id === id) >= items.length - 2 && canLoadMore) onLoadMore()
      }
    }, { root: container, threshold: 0.6 })

    container.querySelectorAll('[data-content-id]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [items, contentId, enabled, canLoadMore, onVisibleContent, onLoadMore])

  return reelsRef
}

export { useReelNavigation }

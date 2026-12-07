import { useWindowVirtualizer } from '@tanstack/react-virtual'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'

const useExploreGrid = (items: ExploreItem[], isLoading: boolean) => {
  const gridRef = useRef<HTMLDivElement>(null)
  const [layout, setLayout] = useState({ width: 0, columns: 2, gap: 8, offset: 0 })

  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const updateLayout = () => {
      setLayout({
        width: grid.clientWidth,
        columns: window.matchMedia('(min-width: 768px)').matches ? 4 : 2,
        gap: window.matchMedia('(min-width: 640px)').matches ? 12 : 8,
        offset: grid.getBoundingClientRect().top + window.scrollY,
      })
    }

    updateLayout()
    const observer = new ResizeObserver(updateLayout)
    observer.observe(grid)
    window.addEventListener('resize', updateLayout)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', updateLayout)
    }
  }, [isLoading])

  const getRowKey = useCallback(
    (index: number) => items[index * layout.columns]?.id ?? index,
    [items, layout.columns],
  )
  const rowHeight =
    (layout.width - layout.gap * (layout.columns - 1)) / layout.columns +
    layout.gap
  const virtualizer = useWindowVirtualizer({
    count: Math.ceil(items.length / layout.columns),
    estimateSize: () => rowHeight,
    getItemKey: getRowKey,
    scrollMargin: layout.offset,
    overscan: 3,
  })

  useLayoutEffect(() => {
    virtualizer.measure()
  }, [layout.width, layout.columns, layout.gap, virtualizer])

  return {
    gridRef,
    columns: layout.columns,
    offset: layout.offset,
    totalHeight: virtualizer.getTotalSize(),
    rows: layout.width > 0 ? virtualizer.getVirtualItems() : [],
  }
}

export { useExploreGrid }

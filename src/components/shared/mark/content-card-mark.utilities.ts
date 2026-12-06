import type { InfiniteData, QueryClient } from '@tanstack/react-query'
import type { Content, ExplorePage } from '../../../services/explore-types'

type MarkResult = Pick<Content, 'saveCount' | 'isSaved'>
const savedKey = ['explore', 'saved'] as const
const feedKey = ['explore', 'feed'] as const

export const updateSavedMarks = (
  client: QueryClient,
  id: string,
  result: MarkResult,
) => {
  const saved = client.getQueryData<ExploreItem[]>(savedKey)
  if (!saved) return

  if (!result.isSaved) {
    client.setQueryData(
      savedKey,
      saved.filter(item => item.id !== id),
    )
    return
  }

  const item =
    client.getQueryData<ExploreItem>(['content', id]) ??
    saved.find(item => item.id === id) ??
    client
      .getQueriesData<InfiniteData<ExplorePage>>({ queryKey: feedKey })
      .flatMap(([, data]) => data?.pages ?? [])
      .flatMap(page => page.items)
      .find(item => item.id === id)

  if (!item) {
    void client.invalidateQueries({ queryKey: savedKey })
    return
  }

  const updated = { ...item, ...result }
  client.setQueryData(
    savedKey,
    saved.some(entry => entry.id === id)
      ? saved.map(entry => (entry.id === id ? updated : entry))
      : [updated, ...saved],
  )
}

export const updateContentMark = (
  client: QueryClient,
  id: string,
  result: MarkResult,
) => {
  client.setQueryData<ExploreItem>(['content', id], item =>
    item ? { ...item, ...result } : item,
  )
  client.setQueriesData<InfiniteData<ExplorePage>>(
    { queryKey: feedKey },
    data => {
      if (!data) return data
      let changed = false
      const pages = data.pages.map(page => {
        if (!page.items.some(item => item.id === id)) return page
        changed = true
        return {
          ...page,
          items: page.items.map(item =>
            item.id === id ? { ...item, ...result } : item,
          ),
        }
      })
      return changed ? { ...data, pages } : data
    },
  )
}

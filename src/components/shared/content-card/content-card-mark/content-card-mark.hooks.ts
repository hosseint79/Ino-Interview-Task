import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query'
import { startTransition, useOptimistic } from 'react'
import type {
  ExploreItem,
  ExplorePage,
} from '../../../../services/explore-types'
import { mockExploreApi } from '../../../../services/mock-explore-api'
import type { MarkProperties } from './content-card-mark.types'

export const useContentCardMark = (properties: MarkProperties) => {
  const { contentId, isSaved, saveCount } = properties

  const queryClient = useQueryClient()

  const [optimistic, setOptimistic] = useOptimistic(
    { isSaved, saveCount },
    (current, next: boolean) => ({
      isSaved: next,
      saveCount: Math.max(
        0,
        current.saveCount + (next === current.isSaved ? 0 : next ? 1 : -1),
      ),
    }),
  )
  const mutation = useMutation({
    scope: { id: `save:${contentId}` },
    mutationFn: (next: boolean) => mockExploreApi.toggleSave(contentId, next),
    onSuccess: result => {
      queryClient.setQueryData<ExploreItem>(['content', contentId], data =>
        data ? { ...data, ...result } : data,
      )
      void queryClient.invalidateQueries({ queryKey: ['explore', 'saved'] })
      queryClient.setQueriesData<InfiniteData<ExplorePage>>(
        { queryKey: ['explore', 'feed'] },
        data => {
          if (!data) return data
          return {
            ...data,
            pages: data.pages.map(page => {
              if (!page.items.some(item => item.id === contentId)) return page
              return {
                ...page,
                items: page.items.map(item =>
                  item.id === contentId ? { ...item, ...result } : item,
                ),
              }
            }),
          }
        },
      )
    },
  })

  const toggle = () => {
    const next = !optimistic.isSaved
    startTransition(async () => {
      setOptimistic(next)
      try {
        await mutation.mutateAsync(next)
      } catch {
        // useOptimistic returns to the server value when the action fails.
      }
    })
  }

  return { optimistic, toggle, isError: mutation.isError }
}

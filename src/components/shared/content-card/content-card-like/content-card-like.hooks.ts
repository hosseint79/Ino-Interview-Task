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
import type { LikeProperties } from './content-card-like.types'

export const useContentCardLike = (properties: LikeProperties) => {
  const { contentId, isLiked, likeCount } = properties

  const queryClient = useQueryClient()
  const [optimistic, setOptimistic] = useOptimistic(
    { isLiked, likeCount },
    (current, next: boolean) => ({
      isLiked: next,
      likeCount: Math.max(
        0,
        current.likeCount + (next === current.isLiked ? 0 : next ? 1 : -1),
      ),
    }),
  )
  const mutation = useMutation({
    scope: { id: `like:${contentId}` },
    mutationFn: (next: boolean) => mockExploreApi.toggleLike(contentId, next),
    onSuccess: result => {
      queryClient.setQueryData<ExploreItem>(['content', contentId], data =>
        data ? { ...data, ...result } : data,
      )
      queryClient.setQueryData<ExploreItem[]>(['explore', 'saved'], data =>
        data?.map(item =>
          item.id === contentId ? { ...item, ...result } : item,
        ),
      )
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
    const next = !optimistic.isLiked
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

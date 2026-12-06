import { HeartIcon } from '@phosphor-icons/react'
import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query'
import { startTransition, useOptimistic } from 'react'
import type { ExploreItem, ExplorePage } from '../../../../services/explore-types'
import { mockExploreApi } from '../../../../services/mock-explore-api'

type LikeProps = { contentId: string; isLiked: boolean; likeCount: number }

const Like = ({ contentId, isLiked, likeCount }: LikeProps) => {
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
      queryClient.setQueryData<ExploreItem>(['content', contentId], data => data ? { ...data, ...result } : data)
      queryClient.setQueryData<ExploreItem[]>(['explore', 'saved'], data =>
        data?.map(item => item.id === contentId ? { ...item, ...result } : item),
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

  return (
    <div>
      <button
        type="button"
        aria-label={optimistic.isLiked ? 'Unlike' : 'Like'}
        aria-pressed={optimistic.isLiked}
        onClick={toggle}
        className="group flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger-500"
      >
        <HeartIcon
          size={21}
          weight={optimistic.isLiked ? 'fill' : 'regular'}
          className="text-danger-500 group-hover:text-danger-600"
          aria-hidden="true"
        />
        <span className="body-xs-m">{optimistic.likeCount}</span>
      </button>
      {mutation.isError && (
        <span role="alert" className="body-xs-r text-white">
          Could not update like. Try again.
        </span>
      )}
    </div>
  )
}

export { Like }

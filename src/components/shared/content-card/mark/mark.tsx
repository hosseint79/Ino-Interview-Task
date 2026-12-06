import { BookmarkSimpleIcon } from '@phosphor-icons/react'
import {
  useMutation,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query'
import { startTransition, useOptimistic } from 'react'
import type { ExploreItem, ExplorePage } from '../../../../services/explore-types'
import { mockExploreApi } from '../../../../services/mock-explore-api'

type MarkProps = { contentId: string; isSaved: boolean; saveCount: number }

const Mark = ({ contentId, isSaved, saveCount }: MarkProps) => {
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
      queryClient.setQueryData<ExploreItem>(['content', contentId], data => data ? { ...data, ...result } : data)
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

  return (
    <div className="absolute right-2 top-2 z-20 flex flex-col items-end">
      <button
        type="button"
        aria-label={optimistic.isSaved ? 'Remove from saved' : 'Save'}
        aria-pressed={optimistic.isSaved}
        onClick={toggle}
        className="flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full text-white enabled:hover:text-primary-200"
      >
        <BookmarkSimpleIcon
          size={20}
          weight={optimistic.isSaved ? 'fill' : 'regular'}
          aria-hidden="true"
        />
        <span className="body-xs-m">{optimistic.saveCount}</span>
      </button>
      {mutation.isError && (
        <span
          role="alert"
          className="body-xs-r rounded bg-black/80 px-2 py-1 text-white"
        >
          Could not save. Try again.
        </span>
      )}
    </div>
  )
}

export { Mark }

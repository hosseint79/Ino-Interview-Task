import { useQueryClient } from '@tanstack/react-query'
import { startTransition, useOptimistic } from 'react'
import { useSaveMutation } from '../../../../services/apis/content/content.api'
import type { ExploreItem } from '../../../../services/explore-types'
import type { MarkProperties } from './content-card-mark.types'
import {
  updateContentMark,
  updateSavedMarks,
} from './content-card-mark.utilities'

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
  const mutation = useSaveMutation(contentId)

  const toggle = () => {
    const next = !optimistic.isSaved
    const savedKey = ['explore', 'saved'] as const
    const saved = queryClient.getQueryData<ExploreItem[]>(savedKey)
    const removedIndex = !next
      ? saved?.findIndex(item => item.id === contentId) ?? -1
      : -1
    const removedItem = removedIndex >= 0 ? saved?.[removedIndex] : undefined

    if (removedItem) {
      void queryClient.cancelQueries({ queryKey: savedKey })
      queryClient.setQueryData<ExploreItem[]>(savedKey, current =>
        current?.filter(item => item.id !== contentId),
      )
    }

    startTransition(async () => {
      setOptimistic(next)
      try {
        const result = await mutation.mutateAsync(next)
        updateSavedMarks(queryClient, contentId, result)
        updateContentMark(queryClient, contentId, result)
      } catch {
        if (removedItem) {
          queryClient.setQueryData<ExploreItem[]>(savedKey, current => {
            if (!current || current.some(item => item.id === contentId))
              return current
            const restored = [...current]
            restored.splice(
              Math.min(removedIndex, restored.length),
              0,
              removedItem,
            )
            return restored
          })
        }
      }
    })
  }

  return { optimistic, toggle, isError: mutation.isError }
}

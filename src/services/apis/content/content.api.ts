import { useMutation, useQuery } from '@tanstack/react-query'
import { mockExploreApi } from '../../../mock/mock-explore-api'

export const useContent = (contentId: string, enabled: boolean) =>
  useQuery({
    queryKey: ['content', contentId],
    queryFn: ({ signal }) => mockExploreApi.getContent(contentId, signal),
    enabled,
  })

export const useLikeMutation = (contentId: string) =>
  useMutation({
    scope: { id: `like:${contentId}` },
    mutationFn: (next: boolean) => mockExploreApi.toggleLike(contentId, next),
  })

export const useSaveMutation = (contentId: string) =>
  useMutation({
    scope: { id: `save:${contentId}` },
    mutationFn: (next: boolean) => mockExploreApi.toggleSave(contentId, next),
  })

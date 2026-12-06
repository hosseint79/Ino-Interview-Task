import { useQuery } from '@tanstack/react-query'
import { mockExploreApi } from '../../../mock/mock-explore-api'

const profileMarksQuery = () => mockExploreApi.getSavedContent()

export const useProfileMarks = () =>
  useQuery({
    queryKey: ['explore', 'saved'],
    queryFn: profileMarksQuery,
  })

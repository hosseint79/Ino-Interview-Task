import { useQuery } from '@tanstack/react-query'
import { mockExploreApi } from '../../../services/mock-explore-api'
import { ProfileMarksGrid } from './profile-marks-grid/profile-marks-grid'
import { ProfileMarksHeader } from './profile-marks-header/profile-marks-header'
import {
  ProfileMarksEmpty,
  ProfileMarksError,
  ProfileMarksLoading,
} from './profile-marks.feedbacks'

const ProfileMarks = () => {
  const {
    data: marks,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['explore', 'saved'],
    queryFn: mockExploreApi.getSavedContent,
  })

  return (
    <section aria-label="Marks">
      <ProfileMarksHeader />

      {isFetching && (!marks || isError) && <ProfileMarksLoading />}
      {isError && !isFetching && (
        <ProfileMarksError onRetry={() => void refetch()} />
      )}
      {!isError && marks?.length === 0 && <ProfileMarksEmpty />}
      {marks && marks.length > 0 && !(isFetching && isError) && (
        <ProfileMarksGrid marks={marks} />
      )}
    </section>
  )
}

export { ProfileMarks }

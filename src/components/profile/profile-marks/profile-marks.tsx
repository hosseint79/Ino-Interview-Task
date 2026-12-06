import { useQuery } from '@tanstack/react-query'
import { mockExploreApi } from '../../../services/mock-explore-api'
import { ContentCard } from '../../shared/content-card/content-card'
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
      <div className="mt-9 flex items-end justify-between gap-4">
        <div>
          <p className="body-xs-m uppercase tracking-[0.16em] text-primary-500">
            Your collection
          </p>
          <h2 className="mt-1 text-xl font-semibold text-text-primary">
            Marks
          </h2>
        </div>
      </div>

      {isFetching && (!marks || isError) && <ProfileMarksLoading />}
      {isError && !isFetching && (
        <ProfileMarksError onRetry={() => void refetch()} />
      )}
      {!isError && marks?.length === 0 && <ProfileMarksEmpty />}
      {marks && marks.length > 0 && !(isFetching && isError) && (
        <div
          className="mt-4 grid grid-cols-2 gap-3 pb-3 md:grid-cols-4"
          aria-label="Saved marks"
        >
          {marks.map(mark => (
              <ContentCard
                key={mark.id}
                contentId={mark.id}
                creatorName={mark.creator.name}
                publishedAt={mark.publishedAt}
                caption={mark.caption}
                price={mark.products[0]?.price}
                currency={mark.products[0]?.currency}
                likeCount={mark.likeCount}
                saveCount={mark.saveCount}
                isLiked={mark.isLiked}
                isSaved={mark.isSaved}
              />
          ))}
        </div>
      )}
    </section>
  )
}

export { ProfileMarks }

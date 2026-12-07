import { ContentCard } from '../../../shared/content-card/content-card'
import type { ProfileMarksGridProperties } from './profile-marks-grid.types'

const ProfileMarksGrid = (properties: ProfileMarksGridProperties) => {
  const { marks } = properties

  return (
    <div
      className="mt-3 grid grid-cols-2 gap-2 pb-3 sm:mt-4 sm:gap-3 md:grid-cols-4"
      aria-label="Saved marks"
    >
      {marks.map(mark => (
        <ContentCard
          key={mark.id}
          item={mark}
          contentId={mark.id}
          imageUrl={mark.mediaUrl}
          imageAlt={`${mark.creator.name}: ${mark.caption}`}
          mediaType={mark.mediaType}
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
  )
}
export { ProfileMarksGrid }

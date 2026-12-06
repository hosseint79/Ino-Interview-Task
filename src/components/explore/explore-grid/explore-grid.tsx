import { ContentCard } from '../../shared/content-card/content-card'
import { ExploreLoading } from '../explore.feedbacks'
import type { ExploreGridProperties } from './explore-grid.types'

const ExploreGrid = (properties: ExploreGridProperties) => {
  const { items, isLoading } = properties

  return (
    <div className="grid grid-cols-2 gap-2 pt-3 pb-8 sm:gap-3 sm:pt-4 md:grid-cols-4">
      {items.map(item => {
        const product = item.products[0]
        return (
          <ContentCard
            key={item.id}
            item={item}
            contentId={item.id}
            imageUrl={item.mediaUrl}
            imageAlt={`${item.creator.name}: ${item.caption}`}
            productId={product?.id}
            creatorName={item.creator.name}
            publishedAt={item.publishedAt}
            caption={item.caption}
            price={product?.price}
            currency={product?.currency}
            likeCount={item.likeCount}
            saveCount={item.saveCount}
            isLiked={item.isLiked}
            isSaved={item.isSaved}
          />
        )
      })}
      {isLoading && <ExploreLoading />}
    </div>
  )
}
export { ExploreGrid }

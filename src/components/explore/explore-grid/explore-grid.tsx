import type { ExploreItem } from '../../../services/explore-types'
import { ContentCard } from '../../shared/content-card/content-card'
import { ExploreLoading } from '../explore.feedbacks'

const ExploreGrid = ({ items, isLoading }: { items: ExploreItem[]; isLoading: boolean }) => (
  <div className="grid-cols-2 grid gap-3 pt-4 pb-8 md:grid-cols-4">
    {items.map(item => {
      const product = item.products[0]
      return (
        <ContentCard
          key={item.id}
          contentId={item.id}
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

export { ExploreGrid }

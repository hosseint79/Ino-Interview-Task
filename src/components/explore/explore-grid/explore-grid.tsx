import { ContentCard } from '../../shared/content-card/content-card'
import { ExploreLoading } from '../explore.feedbacks'
import type { ExploreGridProperties } from './explore-grid.types'
import { useExploreGrid } from './explore-grid.hooks'

const ExploreGrid = (properties: ExploreGridProperties) => {
  const { items, isLoading } = properties
  const { gridRef, columns, offset, totalHeight, rows } = useExploreGrid(items, isLoading)

  return (
    <div className="pt-3 pb-8 sm:pt-4">
      {isLoading && (
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
          <ExploreLoading />
        </div>
      )}
      <div
        ref={gridRef}
        className="relative"
        style={{ height: totalHeight }}
      >
        {rows.map(row => (
            <div
              key={row.key}
              className="absolute left-0 top-0 grid w-full grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4"
              style={{
                transform: `translateY(${row.start - offset}px)`,
              }}
            >
              {items
                .slice(
                  row.index * columns,
                  (row.index + 1) * columns,
                )
                .map(item => {
                  const product = item.products[0]
                  return (
                    <ContentCard
                      key={item.id}
                      item={item}
                      contentId={item.id}
                      imageUrl={item.mediaUrl}
                      imageAlt={`${item.creator.name}: ${item.caption}`}
                      mediaType={item.mediaType}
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
            </div>
          ))}
      </div>
    </div>
  )
}
export { ExploreGrid }

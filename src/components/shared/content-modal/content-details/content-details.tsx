import { Like } from '../../content-card-like/content-card-like'
import { Mark } from '../../content-card-mark/content-card-mark'
import { ProductCard } from '../../../shared/product-card/product-card'
import type { ContentDetailsProperties } from './content-details.types'
import { VideoPlayer } from '../../../shared/video-player/video-player'

const ContentDetails = (properties: ContentDetailsProperties) => {
  const { item } = properties
  return (
    <div
      data-content-id={item.id}
      className="relative min-h-full w-full overflow-hidden text-white"
      style={{ backgroundColor: item.mediaColor }}
    >
      {item.mediaType === 'video' ? (
        <VideoPlayer
          src={item.mediaUrl}
          ariaLabel={`${item.creator.name}: ${item.caption}`}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          preload="metadata"
          interactive
        />
      ) : (
        <img
          src={item.mediaUrl}
          alt={`${item.creator.name}: ${item.caption}`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-black/30"
        aria-hidden="true"
      />
      <Mark
        contentId={item.id}
        isSaved={item.isSaved}
        saveCount={item.saveCount}
      />
      <div className="absolute inset-x-0 bottom-0 max-h-[55%] overflow-y-auto p-3 pb-5 sm:p-4 sm:pb-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="body-sm-s">{item.creator.name}</p>
            <p className="body-xs-r text-white/80">{item.creator.handle}</p>
          </div>
          <Like
            contentId={item.id}
            isLiked={item.isLiked}
            likeCount={item.likeCount}
          />
        </div>
        <p className="body-sm-r mt-2 whitespace-pre-wrap">{item.caption}</p>
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {item.products.map(product => (
            <div key={product.id} className="w-64 shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export { ContentDetails }

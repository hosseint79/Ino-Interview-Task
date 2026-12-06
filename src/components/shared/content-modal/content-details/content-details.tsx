import { ImageIcon, PlayCircleIcon } from '@phosphor-icons/react'
import { Like } from '../../like/content-card-like'
import { Mark } from '../../mark/content-card-mark'
import { ProductCard } from '../../../shared/product-card/product-card'
import type { ContentDetailsProperties } from './content-details.types'

const ContentDetails = (propeties: ContentDetailsProperties) => {
  const { item } = propeties

  return (
    <article
      data-content-id={item.id}
      className="relative min-h-full w-full overflow-hidden text-white"
      style={{ backgroundColor: item.mediaColor }}
    >
      <img
        src={item.mediaUrl}
        alt={`${item.creator.name}: ${item.caption}`}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/10 to-black/30" />
      <div
        className="absolute inset-0 flex items-center justify-center text-white/80"
        role="img"
        aria-label="Content media preview"
      >
        {item.mediaType === 'video' ? (
          <PlayCircleIcon size={58} weight="fill" aria-hidden="true" />
        ) : (
          <ImageIcon size={54} weight="light" aria-hidden="true" />
        )}
      </div>
      <Mark
        contentId={item.id}
        isSaved={item.isSaved}
        saveCount={item.saveCount}
      />
      <div className="absolute inset-x-0 bottom-0 max-h-[55%] overflow-y-auto p-4 pb-6">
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
    </article>
  )
}
export { ContentDetails }

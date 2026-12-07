import { PackageIcon } from '@phosphor-icons/react'
import { StatusBadge } from '../status-badge/status-badge'
import type { ProductCardProperties } from './product-card.types'
import { formatProductPrice, stockPresentation } from './product-card.utilities'

const ProductCard = ({ product }: ProductCardProperties) => {
  const stock = stockPresentation[product.stockStatus]

  return (
    <article className="flex h-full min-w-0 gap-3 rounded-2xl border border-border-secondary bg-background-secondary p-3 text-text-primary shadow-bottom-soft">
      <div
        className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl text-black/50"
        style={{ backgroundColor: product.color }}
      >
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={`${product.title} product image`}
            className="h-full w-full object-cover"
          />
        ) : (
          <span
            aria-label={`${product.title} image unavailable`}
            role="img"
          >
            <PackageIcon size={25} aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="body-xs-m truncate text-text-secondary">{product.brand}</p>
        <h2 className="body-sm-s mt-0.5 truncate text-text-primary">
          {product.title}
        </h2>
        <p className="body-xs-r mt-1 truncate text-text-secondary">
          {product.id} · {product.category}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <strong className="body-sm-s text-primary-600">
            {formatProductPrice(product.price, product.currency)}
          </strong>
          <StatusBadge variant={stock.variant}>
            {stock.label}
          </StatusBadge>
        </div>
      </div>
    </article>
  )
}

export { ProductCard }

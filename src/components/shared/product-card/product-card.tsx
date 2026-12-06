import { PackageIcon } from '@phosphor-icons/react'
import type { Product } from '../../../services/explore-types'

type ProductCardProps = { product: Product }

const formatPrice = (price: number, currency: string) =>
  new Intl.NumberFormat('en', { style: 'currency', currency }).format(price)

const ProductCard = ({ product }: ProductCardProps) => {
  const stockLabel = {
    'in-stock': 'In stock',
    'low-stock': 'Low stock',
    'out-of-stock': 'Out of stock',
  }[product.stockStatus]

  return (
    <article className="flex min-w-0 gap-3 rounded-2xl border border-border-secondary bg-background-secondary p-3 shadow-bottom-soft">
      <div
        className="flex size-16 shrink-0 items-center justify-center rounded-xl text-text-primary/60"
        style={{ backgroundColor: product.color }}
        aria-label={`${product.title} product image`}
        role="img"
      >
        <PackageIcon size={25} aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="body-xs-r text-text-secondary">{product.brand}</p>
        <h2 className="body-sm-s truncate text-text-primary">
          {product.title}
        </h2>
        <p className="body-xs-r mt-1 text-text-secondary">
          {product.id} · {product.category}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <strong className="body-sm-s text-primary-600">
            {formatPrice(product.price, product.currency)}
          </strong>
          <span
            className={`body-xs-m ${product.stockStatus === 'out-of-stock' ? 'text-danger-600' : product.stockStatus === 'low-stock' ? 'text-warning-700' : 'text-success-700'}`}
          >
            {stockLabel}
          </span>
        </div>
      </div>
    </article>
  )
}

export { ProductCard }
export type { ProductCardProps }

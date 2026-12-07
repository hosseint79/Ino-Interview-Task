import type { StatusBadgeVariant } from '../status-badge/status-badge.types'

const stockPresentation: Record<Product['stockStatus'], { label: string; variant: StatusBadgeVariant }> = {
  'in-stock': { label: 'In stock', variant: 'success' },
  'low-stock': { label: 'Low stock', variant: 'warning' },
  'out-of-stock': { label: 'Out of stock', variant: 'danger' },
}

const formatProductPrice = (price: number, currency: string) =>
  new Intl.NumberFormat('en', { style: 'currency', currency }).format(price)

export { formatProductPrice, stockPresentation }

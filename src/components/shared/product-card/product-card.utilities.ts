const stockPresentation: Record<Product['stockStatus'], { label: string; className: string }> = {
  'in-stock': { label: 'In stock', className: 'bg-success-50 text-success-700' },
  'low-stock': { label: 'Low stock', className: 'bg-warning-50 text-warning-700' },
  'out-of-stock': { label: 'Out of stock', className: 'bg-danger-50 text-danger-700' },
}

const formatProductPrice = (price: number, currency: string) =>
  new Intl.NumberFormat('en', { style: 'currency', currency }).format(price)

export { formatProductPrice, stockPresentation }

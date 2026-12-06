const ContentCardPrice = ({
  price,
  currency,
}: {
  price: number
  currency: string
}) => (
  <div className="body-xs-s absolute left-3 top-3 max-w-[calc(100%-5rem)] truncate rounded-full bg-black/60 px-3 py-1.5 text-white backdrop-blur-sm">
    {new Intl.NumberFormat('en', { style: 'currency', currency, minimumFractionDigits: 0 }).format(price)}
  </div>
)

export { ContentCardPrice }

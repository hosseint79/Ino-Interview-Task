import { useEffect, useRef } from 'react'
import type { ContentCardPriceProperties } from './content-card-price.types'

const ContentCardPrice = (properties: ContentCardPriceProperties) => {
  const { price, currency } = properties

  const previousPrice = useRef(price)
  const priceRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (previousPrice.current === price) return
    previousPrice.current = price
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animation = priceRef.current?.animate(
      [
        { backgroundColor: 'rgba(0, 0, 0, 0.6)' },
        { backgroundColor: 'rgba(108, 36, 202, 0.9)' },
        { backgroundColor: 'rgba(0, 0, 0, 0.6)' },
      ],
      { duration: 700, easing: 'ease-out' },
    )
    return () => animation?.cancel()
  }, [price])

  return (
    <div
      ref={priceRef}
      className="body-xs-s absolute left-3 top-3 max-w-[calc(100%-5rem)] truncate rounded-full bg-black/60 px-3 py-1.5 text-white backdrop-blur-sm"
    >
      {new Intl.NumberFormat('en', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
      }).format(price)}
    </div>
  )
}

export { ContentCardPrice }

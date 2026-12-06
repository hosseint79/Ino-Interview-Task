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
      className="absolute left-2 top-2 max-w-[calc(100%-4rem)] truncate rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold leading-4 text-white backdrop-blur-sm sm:body-xs-s sm:left-3 sm:top-3 sm:max-w-[calc(100%-5rem)] sm:px-3 sm:py-1.5"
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

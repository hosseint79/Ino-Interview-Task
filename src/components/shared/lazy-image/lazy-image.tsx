import { memo, useEffect, useRef, useState } from 'react'
import type { LazyImageProperties } from './lazy-image.types'

const LazyImage = memo((properties: LazyImageProperties) => {
  const { src, rootMargin = '200px 0px', ...imageProperties } = properties
  const imageRef = useRef<HTMLImageElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const image = imageRef.current

    if (!image) return

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return

        setShouldLoad(true)
        observer.disconnect()
      },
      { rootMargin },
    )

    observer.observe(image)

    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <img
      ref={imageRef}
      {...imageProperties}
      src={shouldLoad ? src : undefined}
      loading="lazy"
    />
  )
})

export { LazyImage }

import { memo, useEffect, useRef, useState } from 'react'
import type { LazyImageProperties } from './lazy-image.types'
import { Skeleton } from '../skeleton/skeleton'

const LazyImage = memo((properties: LazyImageProperties) => {
  const {
    src,
    rootMargin = '200px 0px',
    onLoad,
    onError,
    ...imageProperties
  } = properties
  const imageRef = useRef<HTMLImageElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [settledSrc, setSettledSrc] = useState<string>()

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
    <>
      {settledSrc !== src && (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
      )}
      <img
        ref={imageRef}
        {...imageProperties}
        src={shouldLoad ? src : undefined}
        loading="lazy"
        onLoad={event => {
          setSettledSrc(src)
          onLoad?.(event)
        }}
        onError={event => {
          setSettledSrc(src)
          onError?.(event)
        }}
      />
    </>
  )
})

export { LazyImage }

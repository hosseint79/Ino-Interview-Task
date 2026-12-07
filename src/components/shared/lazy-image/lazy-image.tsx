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
  const containerRef = useRef<HTMLSpanElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [settledSrc, setSettledSrc] = useState<string>()

  useEffect(() => {
    const container = containerRef.current

    if (!container) return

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

    observer.observe(container)

    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <span ref={containerRef} className="absolute inset-0">
      {settledSrc !== src && (
        <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
      )}
      {shouldLoad && (
        <img
          {...imageProperties}
          src={src}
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
      )}
    </span>
  )
})

export { LazyImage }

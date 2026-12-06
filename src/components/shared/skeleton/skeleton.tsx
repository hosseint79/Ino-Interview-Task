import type { PageHeaderProperties } from './skeleton.types'

const Skeleton = (properties: PageHeaderProperties) => {
  const { className = '', ...props } = properties
  return (
    <div
      {...props}
      aria-hidden="true"
      className={`animate-pulse rounded-2xl bg-border-primary/80 motion-reduce:animate-none ${className}`}
    />
  )
}

export { Skeleton }

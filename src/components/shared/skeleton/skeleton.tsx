import type { ComponentPropsWithRef } from 'react'

const Skeleton = ({ className = '', ...props }: ComponentPropsWithRef<'div'>) => {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={`animate-pulse rounded-ino-card bg-ino-surface-muted motion-reduce:animate-none ${className}`}
    />
  )
}

export { Skeleton }

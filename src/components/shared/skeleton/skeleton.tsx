import type { ComponentPropsWithRef } from 'react'

const Skeleton = ({
  className = '',
  ...props
}: ComponentPropsWithRef<'div'>) => {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={`animate-pulse rounded-2xl bg-border-primary/80 motion-reduce:animate-none ${className}`}
    />
  )
}

export { Skeleton }

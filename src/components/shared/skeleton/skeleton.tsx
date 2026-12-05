import type { ComponentPropsWithRef } from 'react'

const Skeleton = ({ className = '', ...props }: ComponentPropsWithRef<'div'>) => {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={`animate-pulse rounded-2xl bg-border-secondary/60 motion-reduce:animate-none ${className}`}
    />
  )
}

export { Skeleton }

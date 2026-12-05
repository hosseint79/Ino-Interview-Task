import type { ComponentPropsWithRef } from 'react'

const Skeleton = ({ className = '', ...props }: ComponentPropsWithRef<'div'>) => {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-zinc-200 motion-reduce:animate-none ${className}`}
    />
  )
}

export { Skeleton }

import type { ComponentPropsWithoutRef } from 'react'

type LazyImageProperties = Omit<ComponentPropsWithoutRef<'img'>, 'src'> & {
  src: string
  rootMargin?: string
}

export type { LazyImageProperties }

import type { ComponentPropsWithRef } from 'react'

export type InputProps = ComponentPropsWithRef<'input'> & {
  onClear?: () => void
}

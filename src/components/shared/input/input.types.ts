import type { ReactNode } from 'react'

interface InputProperties {
  onClear?: () => void
  children?: ReactNode
  className?: string
  type?: string
  value?: string | number
  disabled?: boolean
  placeholder?: string
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export type { InputProperties }

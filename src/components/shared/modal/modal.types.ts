import type { ReactNode } from 'react'

interface ModalProperties {
  children: ReactNode
  label: string
  onClose: () => void
}
export type { ModalProperties }

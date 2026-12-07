import type { ComponentPropsWithRef } from 'react'

type StatusBadgeVariant = 'success' | 'warning' | 'danger' | 'neutral'

type StatusBadgeProperties = ComponentPropsWithRef<'span'> & {
  variant: StatusBadgeVariant
}

export type { StatusBadgeProperties, StatusBadgeVariant }

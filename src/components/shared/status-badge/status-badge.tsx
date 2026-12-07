import { variantClassNames } from './status-badge.constants'
import type { StatusBadgeProperties } from './status-badge.types'

const StatusBadge = (properties: StatusBadgeProperties) => {
  const { variant, className = '', ...props } = properties

  return (
    <span
      {...props}
      className={`body-xs-m inline-flex rounded-full px-2 py-0.5 ${variantClassNames[variant]} ${className}`}
    />
  )
}

export { StatusBadge }

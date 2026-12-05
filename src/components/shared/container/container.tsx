import type { ContainerProperties } from './container.types'

const Container = ({
  children,
  className = '',
  ...props
}: ContainerProperties) => {
  return (
    <div
      className={`mx-auto w-full max-w-5xl px-3 sm:px-6 lg:px-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export { Container }

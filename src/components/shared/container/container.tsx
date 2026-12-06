import type { ContainerProperties } from './container.types'

const Container = (properties: ContainerProperties) => {
  const { children, className = '', ...props } = properties

  return (
    <div
      className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export { Container }

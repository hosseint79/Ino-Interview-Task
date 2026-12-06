import type { SpinnerProperties } from './spinner.types'

const Spinner = (properties: SpinnerProperties) => {
  const { className = '' } = properties

  return (
    <span
      aria-hidden="true"
      className={`inline-block h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-gray-200 border-r-primary-500 motion-reduce:animate-none ${className}`}
    />
  )
}

export { Spinner }

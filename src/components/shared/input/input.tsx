import type { InputProps } from './input.types'

const Input = (properties: InputProps) => {
  const { type = 'text', className = '', ...props } = properties

  return (
    <input
      type={type}
      className={`h-11 w-full rounded-ino-control border bg-ino-surface px-4 py-2 text-base text-ino-text shadow-sm placeholder:text-ino-text-muted transition-colors focus:border-ino-purple focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  )
}
export { Input }

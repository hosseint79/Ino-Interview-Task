import type { InputProps } from './input.types'

const Input = (properties: InputProps) => {
  const { type = 'text', className = '', ...props } = properties

  return (
    <input
      type={type}
      className={`body-md-r h-11 w-full rounded-xl border border-border-primary bg-background-secondary px-4 py-2 text-text-primary shadow-sm placeholder:text-text-muted transition-colors focus:border-primary-500 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  )
}
export { Input }

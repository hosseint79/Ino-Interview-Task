import type { InputProps } from './input.types'

const Input = (properties: InputProps) => {
  const { type = 'text', className = '', ...props } = properties

  return (
    <input
      type={type}
      className={`h-11 w-full rounded-xl bg-zinc-100 px-4 py-2 text-base text-zinc-950 placeholder:text-zinc-500 focus-visible:outline-1 focus-visible:outline-offset-1 focus-visible:outline-zinc-500 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  )
}
export { Input }

import type { InputProps } from './input.types'
import { XIcon } from '@phosphor-icons/react'

const Input = (properties: InputProps) => {
  const { type = 'text', className = '', onClear, ...props } = properties

  return (
    <div className="relative w-full">
      <input
        type={type}
        className={`body-md-r h-11 w-full rounded-xl border border-border-primary bg-input-background px-4 py-2 text-text-primary shadow-soft placeholder:text-text-muted transition-colors focus-within:outline-0 focus:border-primary-500 disabled:cursor-not-allowed disabled:opacity-50 ${
          onClear ? 'pr-12' : ''
        } ${className}`}
        {...props}
      />
      {onClear && props.value && !props.disabled && (
        <button
          type="button"
          aria-label="Clear input"
          onClick={onClear}
          className="absolute inset-y-0 right-0 duration-300 flex w-11 items-center justify-center rounded-xl text-text-secondary hover:text-text-primary"
        >
          <XIcon size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
export { Input }

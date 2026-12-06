import { useState } from 'react'
import { MoonIcon, SunIcon } from '@phosphor-icons/react'

const ThemeToggle = () => {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === 'dark',
  )

  const toggleTheme = () => {
    const next = !dark
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Theme switching remains available when storage is disabled.
    }
    setDark(next)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
      className="flex h-11 cursor-pointer items-center rounded-full border border-border-secondary bg-background-secondary px-1 text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
    >
      <span aria-hidden="true" className="relative flex h-9 w-[68px] items-center rounded-full bg-primary-50 p-1">
        <span className={`absolute left-1 top-1 h-7 w-7 rounded-full bg-background-primary shadow-sm transition-transform duration-300 motion-reduce:transition-none ${dark ? 'translate-x-8' : 'translate-x-0'}`} />
        <span className={`relative grid h-7 w-7 place-items-center ${dark ? 'text-text-muted' : 'text-primary-500'}`}>
          <SunIcon size={17} weight={dark ? 'regular' : 'fill'} />
        </span>
        <span className={`relative ml-1 grid h-7 w-7 place-items-center ${dark ? 'text-primary-500' : 'text-text-muted'}`}>
          <MoonIcon size={17} weight={dark ? 'fill' : 'regular'} />
        </span>
      </span>
    </button>
  )
}

export { ThemeToggle }

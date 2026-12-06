import { Link } from 'react-router-dom'
import { useState } from 'react'
import { MoonIcon, SunIcon } from '@phosphor-icons/react'

const Profile = () => {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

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
    <div>
      <Link className="body-md-r" to={'/explore'}>Profile</Link>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="fixed right-4 bottom-24 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-border-secondary bg-background-secondary text-text-primary shadow-soft"
      >
        {dark ? <SunIcon size={22} /> : <MoonIcon size={22} />}
      </button>
    </div>
  )
}

export { Profile }

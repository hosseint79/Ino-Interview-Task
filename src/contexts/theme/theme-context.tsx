import { useEffect, useState, type ReactNode } from 'react'
import type { Theme } from './theme'
import { ThemeContext } from './use-theme'

export function ThemeProvider({
  children,
  initialTheme,
}: {
  children: ReactNode
  initialTheme: Theme
}) {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Theme switching remains available when storage is disabled.
    }
  }, [theme])

  const toggleTheme = () =>
    setTheme(current => (current === 'dark' ? 'light' : 'dark'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

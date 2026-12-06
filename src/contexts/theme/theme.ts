export type Theme = 'light' | 'dark'

export function initializeTheme(): Theme {
  let theme: Theme = 'light'
  try {
    const saved = localStorage.getItem('theme')
    theme =
      saved === 'dark' ||
      (saved !== 'light' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
        ? 'dark'
        : 'light'
  } catch {
    // Default to light when browser preferences are unavailable.
  }
  document.documentElement.dataset.theme = theme
  return theme
}

import { ThemeToggle } from '../theme-toggle/theme-toggle'
import type { PageHeaderProperties } from './page-header.types'

const PageHeader = (properties: PageHeaderProperties) => {
  const { title } = properties

  return (
    <header className="flex min-h-12 items-center justify-between pt-3">
      <div className="flex items-center gap-0.5">
        <img
          src="/ino-icon.png"
          alt="INO"
          className="h-9 w-9 rounded-lg object-cover"
        />
        <h1 className="text-2xl text-text-primary">{title}</h1>
      </div>
      <ThemeToggle />
    </header>
  )
}

export { PageHeader }

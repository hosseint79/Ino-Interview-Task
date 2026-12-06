import type { LayoutProperties } from './layout.types'
import { BottomNavigation } from './bottom-navigation/bottom-navigation'

const Layout = (properties: LayoutProperties) => {
  const { children } = properties

  return (
    <main className="min-h-svh bg-background-primary pb-16">
      {children} <BottomNavigation />
    </main>
  )
}

export { Layout }

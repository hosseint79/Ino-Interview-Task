import type { LayoutProperties } from './layout.types'
import { Container } from '../shared/container/container'
import { BottomNavigation } from './bottom-navigation/bottom-navigation'

const Layout = (properties: LayoutProperties) => {
  const { children } = properties

  return (
    <main className="min-h-svh bg-background-primary pb-[64px]">
      <Container>
        {children} <BottomNavigation />
      </Container>
    </main>
  )
}

export { Layout }

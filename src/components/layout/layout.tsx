import type { LayoutProperties } from './layout.types'
import { Container } from '../shared/container/container'
import { BottomNavigation } from './bottom-navigation/bottom-navigation'

const Layout = (properties: LayoutProperties) => {
  const { children } = properties

  return (
    <>
      <Container className="bg-red-50 pb-24">
        {children} <BottomNavigation />
      </Container>
    </>
  )
}

export { Layout }

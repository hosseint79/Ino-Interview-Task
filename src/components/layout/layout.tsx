import type { LayoutProperties } from './layout.types'
import { Container } from '../shared/container/container'

const Layout = (properties: LayoutProperties) => {
  const { children } = properties

  return <Container className="bg-red-50">{children}</Container>
}

export { Layout }

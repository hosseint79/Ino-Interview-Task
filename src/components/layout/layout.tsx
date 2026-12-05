import type { LayoutProperties } from './layout.types'

const Layout = (properties: LayoutProperties) => {
  const { children } = properties

  return <div>{children}</div>
}

export { Layout }

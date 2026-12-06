import type { Content, Creator, Product } from '../mock/explore-types'

declare global {
  type ExploreItem = Content & {
    creator: Creator
    products: Product[]
  }
}

import type { Content, Creator, Product } from '../services/explore-types'

declare global {
  type ExploreItem = Content & {
    creator: Creator
    products: Product[]
  }
}

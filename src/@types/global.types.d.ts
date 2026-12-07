export {}

declare global {
  type Creator = {
    id: string
    name: string
    handle: string
    initials: string
  }

  type Product = {
    id: string
    title: string
    brand: string
    imageUrl?: string
    category: string
    price: number
    currency: string
    stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock'
    color: string
  }

  type Content = {
    id: string
    creatorId: string
    caption: string
    mediaType: 'image' | 'video'
    mediaUrl: string
    mediaColor: string
    publishedAt: string
    likeCount: number
    saveCount: number
    isLiked: boolean
    isSaved: boolean
    productIds: string[]
  }

  type ExploreItem = Content & {
    creator: Creator
    products: Product[]
  }
}

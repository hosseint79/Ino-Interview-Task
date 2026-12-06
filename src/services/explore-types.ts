export type Creator = {
  id: string
  name: string
  handle: string
  initials: string
}

export type Product = {
  id: string
  title: string
  brand: string
  category: string
  price: number
  currency: string
  stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock'
  color: string
}

export type Content = {
  id: string
  creatorId: string
  caption: string
  mediaType: 'image' | 'video'
  mediaColor: string
  publishedAt: string
  likeCount: number
  saveCount: number
  isLiked: boolean
  isSaved: boolean
  productIds: string[]
}

export type ExploreItem = Content & {
  creator: Creator
  products: Product[]
}

export type ExploreQuery = {
  page: number
  pageSize?: number
  query?: string
  category?: string
  signal?: AbortSignal
}

export type ExplorePage = {
  items: ExploreItem[]
  page: number
  pageSize: number
  hasNextPage: boolean
  total: number
}

export type ExploreApi = {
  getExploreFeed: (options: ExploreQuery) => Promise<ExplorePage>
  getContent: (contentId: string, signal?: AbortSignal) => Promise<ExploreItem>
  getSavedContent: () => Promise<ExploreItem[]>
  toggleLike: (contentId: string, liked: boolean) => Promise<Pick<Content, 'likeCount' | 'isLiked'>>
  toggleSave: (contentId: string, saved: boolean) => Promise<Pick<Content, 'saveCount' | 'isSaved'>>
  subscribeToPriceEvents: (listener: (event: PriceEvent) => void) => () => void
}

export type PriceEvent = {
  productId: string
  previousPrice: number
  price: number
}

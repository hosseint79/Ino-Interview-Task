import type { ExploreItem } from '../../../services/explore-types'

interface ContentCardProperties {
  item: ExploreItem
  contentId: string
  productId?: string
  imageUrl?: string
  imageAlt?: string
  creatorName: string
  avatarUrl?: string
  price?: number
  currency?: string
  publishedAt: string
  caption: string
  likeCount?: number
  saveCount?: number
  isLiked?: boolean
  isSaved?: boolean
}

export type { ContentCardProperties }

import type { ReactNode } from 'react'

interface ContentCardProperties {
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
  products?: ReactNode
}

export type { ContentCardProperties }

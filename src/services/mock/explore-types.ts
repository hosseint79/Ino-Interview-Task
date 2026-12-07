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
  toggleLike: (
    contentId: string,
    liked: boolean,
  ) => Promise<Pick<Content, 'likeCount' | 'isLiked'>>
  toggleSave: (
    contentId: string,
    saved: boolean,
  ) => Promise<Pick<Content, 'saveCount' | 'isSaved'>>
}

import { useInfiniteQuery } from '@tanstack/react-query'
import { mockExploreApi } from '../../../mock/mock-explore-api'
import type { ExploreQuery } from '../../../mock/explore-types'

const exploreFeedQuery = (options: ExploreQuery) =>
  mockExploreApi.getExploreFeed(options)

export const useExploreFeed = (query: string, category: string) => {
  return useInfiniteQuery({
    queryKey: ['explore', 'feed', query, category],
    refetchInterval: 30_000,
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      exploreFeedQuery({
        page: pageParam,
        query,
        category,
        signal,
      }),
    getNextPageParam: (lastPage, pages) => {
      if (
        !lastPage.hasNextPage ||
        lastPage.items.length === 0 ||
        pages.some(page => page !== lastPage && page.page === lastPage.page)
      )
        return undefined
      return lastPage.page + 1
    },
  })
}

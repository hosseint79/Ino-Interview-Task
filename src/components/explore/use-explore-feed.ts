import { useInfiniteQuery } from '@tanstack/react-query'
import { mockExploreApi } from '../../services/mock-explore-api'

export const useExploreFeed = (query: string) =>
  useInfiniteQuery({
    queryKey: ['explore', 'feed', query],
    refetchInterval: 30_000,
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      mockExploreApi.getExploreFeed({ page: pageParam, query, signal }),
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

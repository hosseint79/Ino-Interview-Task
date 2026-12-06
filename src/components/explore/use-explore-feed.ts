import {
  useInfiniteQuery,
  useQueryClient,
  type InfiniteData,
} from '@tanstack/react-query'
import { useEffect } from 'react'
import { mockExploreApi } from '../../services/mock-explore-api'
import type { ExplorePage } from '../../services/explore-types'

export const useExploreFeed = (query: string, category: string) => {
  const queryClient = useQueryClient()

  useEffect(
    () =>
      mockExploreApi.subscribeToPriceEvents(event => {
        queryClient.setQueriesData<InfiniteData<ExplorePage>>(
          { queryKey: ['explore', 'feed'] },
          data => {
            if (!data) return data
            let changed = false
            const pages = data.pages.map(page => {
              let pageChanged = false
              const items = page.items.map(item => {
                if (
                  !item.products.some(
                    product =>
                      product.id === event.productId &&
                      product.price !== event.price,
                  )
                )
                  return item
                changed = pageChanged = true
                return {
                  ...item,
                  products: item.products.map(product =>
                    product.id === event.productId
                      ? { ...product, price: event.price }
                      : product,
                  ),
                }
              })
              return pageChanged ? { ...page, items } : page
            })
            return changed ? { ...data, pages } : data
          },
        )
      }),
    [queryClient],
  )

  return useInfiniteQuery({
    queryKey: ['explore', 'feed', query, category],
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      mockExploreApi.getExploreFeed({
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

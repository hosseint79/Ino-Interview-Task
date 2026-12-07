import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { ExplorePage } from '../../../mock/explore-types'
import { useExploreFeed } from './explore.api'

const { getExploreFeed } = vi.hoisted(() => ({ getExploreFeed: vi.fn() }))

vi.mock('../../../mock/mock-explore-api', () => ({
  mockExploreApi: { getExploreFeed },
}))

const createPage = (price: number, category = 'Style'): ExplorePage =>
  ({
    items: [
      {
        id: 'content-1',
        creatorId: 'creator-1',
        creator: {
          id: 'creator-1',
          name: 'Creator',
          handle: '@creator',
          initials: 'CR',
        },
        caption: 'A product',
        mediaType: 'image',
        mediaUrl: '',
        mediaColor: 'black',
        publishedAt: '2026-01-01T00:00:00.000Z',
        likeCount: 0,
        saveCount: 0,
        isLiked: false,
        isSaved: false,
        productIds: ['product-1'],
        products: [
          {
            id: 'product-1',
            title: 'Product',
            brand: 'INO',
            price,
            currency: 'USD',
            category,
            stockStatus: 'in-stock',
            color: 'black',
          },
        ],
      },
    ],
    page: 1,
    pageSize: 20,
    hasNextPage: false,
    total: 1,
  })

describe('useExploreFeed', () => {
  afterEach(() => {
    getExploreFeed.mockReset()
  })

  it('uses the latest product price after a feed refetch', async () => {
    getExploreFeed.mockResolvedValueOnce(createPage(20)).mockResolvedValueOnce(
      createPage(24),
    )
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    })
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )

    const { result } = renderHook(() => useExploreFeed('', ''), { wrapper })

    await waitFor(() => expect(result.current.data).toBeDefined())
    expect(result.current.data?.pages[0].items[0].products[0].price).toBe(20)

    await act(async () => {
      await result.current.refetch()
    })

    expect(getExploreFeed).toHaveBeenCalledTimes(2)
    await waitFor(() =>
      expect(result.current.data?.pages[0].items[0].products[0].price).toBe(
        24,
      ),
    )
  })

  it('passes the search and category filters to the feed request', async () => {
    getExploreFeed.mockResolvedValueOnce(createPage(68, 'Home'))
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    })
    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )

    const { result } = renderHook(() => useExploreFeed('espresso', 'Home'), {
      wrapper,
    })

    await waitFor(() => expect(result.current.data).toBeDefined())

    expect(getExploreFeed).toHaveBeenCalledWith(
      expect.objectContaining({
        page: 1,
        query: 'espresso',
        category: 'Home',
      }),
    )
    expect(result.current.data?.pages[0].items[0].products[0].category).toBe(
      'Home',
    )
  })
})

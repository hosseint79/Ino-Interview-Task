import { content, creators, products } from './explore-seed'
import type { ExploreApi, ExploreItem, ExplorePage, ExploreQuery } from './explore-types'

const DEFAULT_PAGE_SIZE = 20
const REQUEST_DELAY = 350

const normalize = (value: string | undefined) =>
  value?.trim().toLocaleLowerCase() ?? ''

const wait = (milliseconds: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, milliseconds)

    const onAbort = () => {
      window.clearTimeout(timer)
      reject(new DOMException('The request was aborted.', 'AbortError'))
    }

    if (signal?.aborted) {
      onAbort()
      return
    }

    signal?.addEventListener('abort', onAbort, { once: true })
  })

const createExploreItem = (
  contentItem: (typeof content)[number],
): ExploreItem => ({
  ...contentItem,
  creator:
    creators.find(creator => creator.id === contentItem.creatorId) ??
    creators[0],
  products: contentItem.productIds
    .map(productId => products.find(product => product.id === productId))
    .filter((product): product is (typeof products)[number] =>
      Boolean(product),
    ),
})

const getExploreFeed = async ({
  page,
  pageSize = DEFAULT_PAGE_SIZE,
  query,
  category,
  signal,
}: ExploreQuery): Promise<ExplorePage> => {
  await wait(REQUEST_DELAY, signal)

  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(pageSize) || pageSize < 1) {
    throw new Error('Page and page size must be positive integers.')
  }

  const normalizedQuery = normalize(query)
  const normalizedCategory = normalize(category)
  const filtered = content.map(createExploreItem).filter(item => {
    const searchableText = [
      item.caption,
      item.creator.name,
      item.creator.handle,
      ...item.products.flatMap(product => [
        product.title,
        product.brand,
        product.category,
      ]),
    ]
      .join(' ')
      .toLocaleLowerCase()
    const matchesQuery =
      !normalizedQuery || searchableText.includes(normalizedQuery)
    const matchesCategory =
      !normalizedCategory ||
      item.products.some(
        product => normalize(product.category) === normalizedCategory,
      )

    return matchesQuery && matchesCategory
  })

  const start = (page - 1) * pageSize
  const items = filtered.slice(start, start + pageSize)

  return {
    items: structuredClone(items),
    page,
    pageSize,
    hasNextPage: start + pageSize < filtered.length,
    total: filtered.length,
  }
}

export const mockExploreApi: ExploreApi = {
  getExploreFeed,
}

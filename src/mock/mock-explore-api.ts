import { content, creators, products } from './explore-seed'
import type {
  Content,
  ExploreApi,
  ExplorePage,
  ExploreQuery,
} from './explore-types'

const DEFAULT_PAGE_SIZE = 20
const REQUEST_DELAY = 350
const PRICE_UPDATE_INTERVAL = 10_000

const interactionState = new Map<
  string,
  Pick<Content, 'likeCount' | 'isLiked' | 'saveCount' | 'isSaved'>
>()
const livePrices = new Map(products.map(product => [product.id, product.price]))
let priceIndex = 0
let priceCursor = 0
let priceTimer: ReturnType<typeof window.setInterval> | undefined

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
  ...(interactionState.get(contentItem.id) ?? {}),
  creator:
    creators.find(creator => creator.id === contentItem.creatorId) ??
    creators[0],
  products: contentItem.productIds
    .map(productId => {
      const product = products.find(candidate => candidate.id === productId)
      return product
        ? { ...product, price: livePrices.get(product.id) ?? product.price }
        : undefined
    })
    .filter((product): product is (typeof products)[number] =>
      Boolean(product),
    ),
})

const updatePrice = (productId: string) => {
  const product = products.find(candidate => candidate.id === productId)
  if (!product) return
  priceIndex += 1
  const previousPrice = livePrices.get(product.id) ?? product.price
  const price = Math.max(1, previousPrice + (priceIndex % 3 === 0 ? -3 : 4))
  livePrices.set(product.id, price)
}

const updateScheduledPrices = () => {
  // Keep the first card visibly live, then rotate two additional products.
  updatePrice(products[0].id)

  const rotatingProducts = products.slice(1)
  const updateCount = Math.min(2, rotatingProducts.length)
  for (let offset = 0; offset < updateCount; offset += 1) {
    updatePrice(
      rotatingProducts[(priceCursor + offset) % rotatingProducts.length].id,
    )
  }
  priceCursor += updateCount
}

const startPriceUpdates = () => {
  if (priceTimer !== undefined) return
  priceTimer = window.setInterval(updateScheduledPrices, PRICE_UPDATE_INTERVAL)
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    if (priceTimer !== undefined) {
      window.clearInterval(priceTimer)
      priceTimer = undefined
    }
  })
}

const updateInteraction = async <K extends 'like' | 'save'>(
  contentId: string,
  enabled: boolean,
  type: K,
) => {
  await wait(350)
  // Keep one deterministic failure available so the UI rollback path is easy
  // to verify while working with the mock.
  if (
    (type === 'like' && contentId === 'content-13') ||
    (type === 'save' && contentId === 'content-17')
  ) {
    throw new Error('Mock interaction failed.')
  }
  const source = content.find(item => item.id === contentId)
  if (!source) throw new Error('Content was not found.')
  const previous = interactionState.get(contentId) ?? {
    likeCount: source.likeCount,
    isLiked: source.isLiked,
    saveCount: source.saveCount,
    isSaved: source.isSaved,
  }
  const next =
    type === 'like'
      ? {
          ...previous,
          isLiked: enabled,
          likeCount: Math.max(
            0,
            previous.likeCount +
              (enabled === previous.isLiked ? 0 : enabled ? 1 : -1),
          ),
        }
      : {
          ...previous,
          isSaved: enabled,
          saveCount: Math.max(
            0,
            previous.saveCount +
              (enabled === previous.isSaved ? 0 : enabled ? 1 : -1),
          ),
        }
  interactionState.set(contentId, next)
  return next
}

const getExploreFeed = async ({
  page,
  pageSize = DEFAULT_PAGE_SIZE,
  query,
  category,
  signal,
}: ExploreQuery): Promise<ExplorePage> => {
  startPriceUpdates()
  await wait(REQUEST_DELAY, signal)

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(pageSize) ||
    pageSize < 1
  ) {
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
    items: structuredClone(items).map(item => ({
      ...item,
      products: item.products.map(product => ({
        ...product,
        price: livePrices.get(product.id) ?? product.price,
      })),
    })),
    page,
    pageSize,
    hasNextPage: start + pageSize < filtered.length,
    total: filtered.length,
  }
}

const getContent = async (
  contentId: string,
  signal?: AbortSignal,
): Promise<ExploreItem> => {
  await wait(REQUEST_DELAY, signal)
  const source = content.find(item => item.id === contentId)
  if (!source) throw new Error('Content was not found.')

  return structuredClone(createExploreItem(source))
}

const getSavedContent = async (): Promise<ExploreItem[]> => {
  await wait(REQUEST_DELAY)
  return structuredClone(
    content.map(createExploreItem).filter(item => item.isSaved),
  )
}

export const mockExploreApi: ExploreApi = {
  getExploreFeed,
  getContent,
  getSavedContent,
  toggleLike: async (contentId, liked) => {
    const result = await updateInteraction(contentId, liked, 'like')
    return { likeCount: result.likeCount, isLiked: result.isLiked }
  },
  toggleSave: async (contentId, saved) => {
    const result = await updateInteraction(contentId, saved, 'save')
    return { saveCount: result.saveCount, isSaved: result.isSaved }
  },
}

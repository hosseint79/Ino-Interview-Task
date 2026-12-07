import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContentCard } from './content-card'

const item: ExploreItem = {
  id: 'content-01', creatorId: 'creator-01', creator: { id: 'creator-01', name: 'Sahar Kh.', handle: '@saharstudio', initials: 'SK' }, caption: 'An evening uniform, softened by candlelight.', mediaType: 'image', mediaUrl: '/content-images/fashion-01.jpg', mediaColor: '#b88e66', publishedAt: '2026-12-05T00:00:00.000Z', likeCount: 620, saveCount: 80, isLiked: false, isSaved: false, productIds: ['product-01'], products: [{ id: 'product-01', title: 'Walnut monk strap', brand: 'Mara Menswear', imageUrl: '/products-images/mens-shoe-brown.jpg', price: 189, currency: 'USD', category: 'Style', stockStatus: 'in-stock', color: '#b88e66' }],
}

const meta = { title: 'Shared/ContentCard', component: ContentCard } satisfies Meta<typeof ContentCard>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { item, contentId: item.id, imageUrl: item.mediaUrl, imageAlt: 'Sahar Kh. fashion look', mediaType: item.mediaType, creatorName: item.creator.name, publishedAt: item.publishedAt, caption: item.caption, price: item.products[0].price, currency: item.products[0].currency, likeCount: item.likeCount, saveCount: item.saveCount, isLiked: item.isLiked, isSaved: item.isSaved },
  decorators: [Story => <div className="w-72"><Story /></div>],
}

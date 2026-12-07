import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { ContentModal } from './content-modal'

const item: ExploreItem = {
  id: 'content-01',
  creatorId: 'creator-01',
  creator: {
    id: 'creator-01',
    name: 'Sahar Kh.',
    handle: '@saharstudio',
    initials: 'SK',
  },
  caption: 'An evening uniform, softened by candlelight.',
  mediaType: 'image',
  mediaUrl: '/content-images/fashion-01.jpg',
  mediaColor: '#b88e66',
  publishedAt: '2026-12-05T00:00:00.000Z',
  likeCount: 620,
  saveCount: 80,
  isLiked: false,
  isSaved: false,
  productIds: ['product-01'],
  products: [
    {
      id: 'product-01',
      title: 'Walnut monk strap',
      brand: 'Mara Menswear',
      imageUrl: '/products-images/mens-shoe-brown.jpg',
      price: 189,
      currency: 'USD',
      category: 'Style',
      stockStatus: 'in-stock',
      color: '#b88e66',
    },
  ],
}

const meta = {
  title: 'Shared/ContentModal',
  component: ContentModal,
} satisfies Meta<typeof ContentModal>
export default meta
type Story = StoryObj<typeof meta>

const ModalExample = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      {open ? (
        <ContentModal item={item} onClose={() => setOpen(false)} />
      ) : (
        <button type="button" onClick={() => setOpen(true)}>
          Open content details
        </button>
      )}
    </>
  )
}

export const Default: Story = {
  args: { item, onClose: () => undefined },
  render: () => <ModalExample />,
}

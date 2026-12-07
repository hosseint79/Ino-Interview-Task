import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProductCard } from './product-card'

const meta = { title: 'Shared/ProductCard', component: ProductCard } satisfies Meta<typeof ProductCard>
export default meta
type Story = StoryObj<typeof meta>

export const InStock: Story = {
  args: {
    product: {
      id: 'product-01', title: 'Walnut monk strap', brand: 'Mara Menswear', imageUrl: '/products-images/mens-shoe-brown.jpg', price: 189, currency: 'USD', category: 'Style', stockStatus: 'in-stock', color: '#b88e66',
    },
  },
}

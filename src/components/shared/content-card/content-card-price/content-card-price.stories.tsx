import type { Meta, StoryObj } from '@storybook/react-vite'
import { ContentCardPrice } from './content-card-price'

const meta = { title: 'Shared/ContentCardPrice', component: ContentCardPrice } satisfies Meta<typeof ContentCardPrice>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { price: 189, currency: 'USD' }, decorators: [Story => <div className="relative h-24 w-72 rounded-2xl bg-slate-900"><Story /></div>] }

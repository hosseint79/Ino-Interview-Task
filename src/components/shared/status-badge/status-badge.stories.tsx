import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusBadge } from './status-badge'

const meta = { title: 'Shared/StatusBadge', component: StatusBadge } satisfies Meta<typeof StatusBadge>
export default meta
type Story = StoryObj<typeof meta>

export const InStock: Story = { args: { variant: 'success', children: 'In stock' } }
export const LowStock: Story = { args: { variant: 'warning', children: 'Low stock' } }
export const OutOfStock: Story = { args: { variant: 'danger', children: 'Out of stock' } }

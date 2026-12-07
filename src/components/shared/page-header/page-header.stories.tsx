import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageHeader } from './page-header'

const meta = { title: 'Shared/PageHeader', component: PageHeader } satisfies Meta<typeof PageHeader>
export default meta
type Story = StoryObj<typeof meta>

export const Explore: Story = { args: { title: 'Explore' } }

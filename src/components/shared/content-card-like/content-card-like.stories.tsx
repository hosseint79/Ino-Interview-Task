import type { Meta, StoryObj } from '@storybook/react-vite'
import { Like } from './content-card-like'

const meta = { title: 'Shared/Like', component: Like } satisfies Meta<typeof Like>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { contentId: 'content-01', isLiked: false, likeCount: 620 } }
export const Liked: Story = { args: { contentId: 'content-01', isLiked: true, likeCount: 621 } }

import type { Meta, StoryObj } from '@storybook/react-vite'
import { VideoPlayer } from './video-player'

const meta = { title: 'Shared/VideoPlayer', component: VideoPlayer } satisfies Meta<typeof VideoPlayer>
export default meta
type Story = StoryObj<typeof meta>

export const Interactive: Story = {
  args: { src: '/content-videos/fashion-video-01.mp4', ariaLabel: 'Fashion video', interactive: true, loop: true, className: 'h-72 w-72 object-cover' },
}

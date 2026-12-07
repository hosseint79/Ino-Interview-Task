import type { Meta, StoryObj } from '@storybook/react-vite'
import { Mark } from './content-card-mark'

const meta = { title: 'Shared/Save', component: Mark } satisfies Meta<typeof Mark>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { args: { contentId: 'content-01', isSaved: false, saveCount: 80 } }
export const Saved: Story = { args: { contentId: 'content-01', isSaved: true, saveCount: 81 } }

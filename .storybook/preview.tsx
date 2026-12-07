import type { Preview } from '@storybook/react-vite'
import { AppProviders } from './app-providers'
import '../src/index.css'

const preview: Preview = {
  decorators: [Story => <AppProviders><Story /></AppProviders>],
  parameters: {
    controls: { expanded: true },
    layout: 'centered',
  },
}

export default preview

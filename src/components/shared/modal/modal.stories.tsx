import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Modal } from './modal'

const meta = { title: 'Shared/Modal', component: Modal } satisfies Meta<typeof Modal>
export default meta
type Story = StoryObj<typeof meta>

const ModalExample = () => {
  const [open, setOpen] = useState(false)
  return <>{open ? <Modal label="Example modal" onClose={() => setOpen(false)}><div className="flex h-full items-center justify-center text-text-primary">Modal content</div></Modal> : <button type="button" onClick={() => setOpen(true)}>Open modal</button>}</>
}

export const Default: Story = {
  args: { label: 'Example modal', onClose: () => undefined, children: null },
  render: () => <ModalExample />,
}

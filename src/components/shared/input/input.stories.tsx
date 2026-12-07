import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { Input } from './input'

const meta = { title: 'Shared/Input', component: Input } satisfies Meta<typeof Input>
export default meta
type Story = StoryObj<typeof meta>

const SearchInput = () => {
  const [value, setValue] = useState('')
  return <Input placeholder="Search Explore..." value={value} onChange={event => setValue(event.target.value)} onClear={() => setValue('')} />
}

export const Search: Story = { render: () => <div className="w-80"><SearchInput /></div> }

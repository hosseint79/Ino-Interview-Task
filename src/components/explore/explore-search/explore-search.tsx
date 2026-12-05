import { useState } from 'react'
import { Input } from '../../shared/input/input'

const ExploreSearch = () => {
  const [query, setQuery] = useState('')

  return (
    <>
      <Input
        placeholder="Search accounts..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
    </>
  )
}

export { ExploreSearch }

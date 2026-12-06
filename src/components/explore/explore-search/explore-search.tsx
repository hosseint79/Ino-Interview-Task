import { useSearchParams } from 'react-router-dom'
import { Input } from '../../shared/input/input'

const ExploreSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''

  const setQuery = (value: string) => {
    const nextParams = new URLSearchParams(searchParams)
    if (value) nextParams.set('query', value)
    else nextParams.delete('query')
    setSearchParams(nextParams, { replace: true })
  }

  return (
    <>
      <Input
        placeholder="Search accounts..."
        aria-label="Search accounts"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
    </>
  )
}

export { ExploreSearch }

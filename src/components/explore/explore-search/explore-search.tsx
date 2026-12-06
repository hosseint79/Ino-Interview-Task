import { useSearchParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { debounce } from '../../../hooks/use-debounce/debounce'
import { Input } from '../../shared/input/input'

const ExploreSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query') ?? ''
  const [input, setInput] = useState(query)
  const updateQuery = useMemo(
    () =>
      debounce((value: string) => {
        setSearchParams(
          current => {
            const next = new URLSearchParams(current)
            if (value) next.set('query', value)
            else next.delete('query')
            return next
          },
          { replace: true },
        )
      }, 1000),
    [setSearchParams],
  )

  useEffect(() => () => updateQuery.cancel(), [updateQuery])

  return (
    <Input
      placeholder="Search accounts..."
      aria-label="Search accounts"
      value={input}
      onClear={() => {
        setInput('')
        setSearchParams(
          current => {
            const next = new URLSearchParams(current)
            next.delete('query')
            return next
          },
          { replace: true },
        )
      }}
      onChange={e => {
        const value = e.target.value
        setInput(value)
        updateQuery.run(value)
      }}
    />
  )
}

export { ExploreSearch }

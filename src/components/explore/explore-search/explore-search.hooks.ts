import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { debounce } from '../../../utilities/debounce/debounce'

export const useExploreSearchHook = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [input, setInput] = useState(searchParams.get('query') ?? '')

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

  useEffect(() => () => updateQuery.clear(), [updateQuery])

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setInput(value)
    updateQuery.run(value)
  }

  const handleClear = () => {
    updateQuery.clear()
    setInput('')
    setSearchParams(
      current => {
        const next = new URLSearchParams(current)
        next.delete('query')
        return next
      },
      { replace: true },
    )
  }

  return { input, handleChange, handleClear }
}

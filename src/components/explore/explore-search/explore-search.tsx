import { Input } from '../../shared/input/input'
import { useExploreSearchHook } from './explore-search.hooks'

const ExploreSearch = () => {
  const { input, handleChange, handleClear } = useExploreSearchHook()

  return (
    <Input
      placeholder="Search accounts..."
      aria-label="Search accounts"
      value={input}
      onClear={handleClear}
      onChange={handleChange}
    />
  )
}

export { ExploreSearch }

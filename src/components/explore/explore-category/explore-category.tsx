import { useSearchParams } from 'react-router-dom'

const categories = ['Style', 'Home', 'Beauty', 'Tech']

const ExploreCategory = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') ?? ''

  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="-mx-1 flex gap-2 overflow-x-auto px-1"
    >
      {[
        '',
        ...categories,
        ...(category &&
        !categories.some(
          value => value.toLowerCase() === category.toLowerCase(),
        )
          ? [category]
          : []),
      ].map(value => {
        const selected = value.toLowerCase() === category.toLowerCase()
        return (
          <button
            key={value || 'all'}
            type="button"
            aria-pressed={selected}
            onClick={() =>
              setSearchParams(current => {
                const next = new URLSearchParams(current)
                if (value) next.set('category', value)
                else next.delete('category')
                return next
              })
            }
            className="body-xs-m flex pt-2 pb-1 shrink-0 cursor-pointer items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
          >
            <span
              className={`flex h-8 w-full items-center justify-center rounded-full border px-5 ${
                selected
                  ? 'border-primary-500 bg-primary-100 text-primary-700'
                  : 'border-border-secondary bg-background-secondary text-text-secondary hover:bg-primary-50'
              }`}
            >
              {value || 'All'}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { ExploreCategory }

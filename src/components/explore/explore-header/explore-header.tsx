import { ExploreSearch } from '../explore-search/explore-search'
import { ThemeToggle } from '../../shared/theme-toggle/theme-toggle'
import { ExploreCategory } from '../explore-category/explore-category'

const ExploreHeader = () => {
  return (
    <>
      <header className="flex min-h-12 items-center justify-between pt-3">
        <div className="flex items-center gap-0.5">
        <img
          src="/ino-icon.png"
          alt="INO"
          className="h-9 w-9 rounded-lg object-cover"
        />
        <h1 className="text-2xl text-text-primary">Explore</h1>
        </div>
        <ThemeToggle />
      </header>
      <div className="sticky shadow-bottom-soft top-0 z-10 bg-background-primary/95 py-2 backdrop-blur-sm">
        <div className="flex flex-col gap-1">
          <ExploreSearch />
          <ExploreCategory />
        </div>
      </div>
    </>
  )
}

export { ExploreHeader }

import { ExploreSearch } from '../explore-search/explore-search'

const ExploreHeader = () => {
  return (
    <>
      <header className="flex items-center gap-0.5 pt-3">
        <img
          src="/ino-icon.png"
          alt="INO"
          className="h-9 w-9 rounded-lg object-cover"
        />
        <h1 className="text-2xl text-text-primary">Explore</h1>
      </header>
      <div className="sticky shadow-bottom-soft top-0 z-10 bg-background-primary/95 py-3 backdrop-blur-sm">
        <ExploreSearch />
      </div>
    </>
  )
}

export { ExploreHeader }

import { ExploreSearch } from '../explore-search/explore-search'
import { ThemeToggle } from '../../shared/theme-toggle/theme-toggle'
import { ExploreCategory } from '../explore-category/explore-category'
import { Container } from '../../shared/container/container'

const ExploreHeader = () => {
  return (
    <>
      <div className="px-10">
        <Container>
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
        </Container>
      </div>

      <div className="sticky top-0 z-10">
        <Container className="shadow-bottom-soft bg-background-primary/95 py-2 backdrop-blur-sm">
          <div className="flex flex-col gap-1">
            <ExploreSearch />
            <ExploreCategory />
          </div>
        </Container>
      </div>
    </>
  )
}

export { ExploreHeader }

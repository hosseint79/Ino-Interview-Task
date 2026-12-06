import { ExploreSearch } from '../explore-search/explore-search'
import { PageHeader } from '../../shared/page-header/page-header'
import { ExploreCategory } from '../explore-category/explore-category'
import { Container } from '../../shared/container/container'

const ExploreHeader = () => {
  return (
    <>
      <Container>
        <PageHeader title="Explore" />
      </Container>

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

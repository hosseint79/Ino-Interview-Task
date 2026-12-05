import { Link } from 'react-router-dom'
import { ExploreSearch } from './explore-search/explore-search'
import { Skeleton } from '../shared/skeleton/skeleton'

const Explore = () => (
  <div className="w-full">
    <div className="sticky top-0 z-10 bg-white py-2">
      <ExploreSearch />
    </div>
    <div className="grid grid-cols-3 md:grid-cols-4 gap-3 pt-4 pb-8">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(item => (
        <div key={item} className="h-[300px]">
          <Skeleton className="h-full w-full" />
        </div>
      ))}
    </div>
  </div>
)

export { Explore }

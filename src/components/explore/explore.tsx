import { Link } from 'react-router-dom'
import { ExploreSearch } from './explore-search/explore-search'

const Explore = () => (
  <div className="w-full">
    <div className="sticky top-0 z-10 bg-white py-2">
      <ExploreSearch />
    </div>
    <div>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(item => (
        <div key={item} className="h-[300px] bg-red-300">
          <Link
            to="/profile"
            className="mt-8 inline-block text-sm text-zinc-500 underline-offset-4 hover:underline"
          >
            Explore
          </Link>
        </div>
      ))}
    </div>
  </div>
)

export { Explore }

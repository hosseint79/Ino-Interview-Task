import { Link } from 'react-router-dom'
import { ExploreSearch } from './explore-search/explore-search'

const Explore = () => (
  <main className="min-h-screen bg-white px-4 pt-4 text-zinc-950 sm:px-6">
    <div className="mx-auto w-full max-w-xl">
      <ExploreSearch />
      <Link to="/profile" className="mt-8 inline-block text-sm text-zinc-500 underline-offset-4 hover:underline">
        Explore
      </Link>
    </div>
  </main>
)

export { Explore }

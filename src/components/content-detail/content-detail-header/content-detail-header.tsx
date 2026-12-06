import { ArrowLeftIcon } from '@phosphor-icons/react'
import { Link } from 'react-router-dom'

const ContentDetailHeader = () => (
  <header className="sticky top-0 z-30 bg-background-primary/95 py-2 shadow-bottom-soft backdrop-blur-sm">
    <Link to="/explore" className="body-sm-m inline-flex min-h-11 items-center gap-2 rounded-full text-text-primary focus-visible:outline-2 focus-visible:outline-primary-500">
      <ArrowLeftIcon size={20} aria-hidden="true" /> Back to Explore
    </Link>
  </header>
)

export { ContentDetailHeader }

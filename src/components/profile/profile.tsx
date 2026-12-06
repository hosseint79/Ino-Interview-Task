import { Link } from 'react-router-dom'
import { ArrowRightIcon, BookmarkSimpleIcon } from '@phosphor-icons/react'
import { ProfileHeader } from './profile-header/profile-header'
import { ProfileInfo } from './profile-info/profile-info'

const marks = [
  {
    id: 'mark-1',
    title: 'Aster Silk Shirt',
    brand: 'Noma Studio',
    price: '$78',
    tone: 'from-[#d8c7b7] to-[#936c5b]',
  },
  {
    id: 'mark-2',
    title: 'Soft Daily Tote',
    brand: 'Atelier 04',
    price: '$124',
    tone: 'from-[#7a8b78] to-[#334b41]',
  },
  {
    id: 'mark-3',
    title: 'Sculptural Glass',
    brand: 'Forma',
    price: '$42',
    tone: 'from-[#d7b6a5] to-[#a35b4b]',
  },
]

const Profile = () => {
  return (
    <section className="w-full pb-8">
      <ProfileHeader />

      <ProfileInfo />

      <div className="mt-9 flex items-end justify-between gap-4">
        <div>
          <p className="body-xs-m uppercase tracking-[0.16em] text-primary-500">
            Your collection
          </p>
          <h2 className="mt-1 text-xl font-semibold text-text-primary">
            Marks
          </h2>
        </div>
        <Link
          to="/explore"
          className="body-sm-m inline-flex items-center gap-1 text-primary-500 hover:text-primary-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
        >
          Explore <ArrowRightIcon size={16} aria-hidden="true" />
        </Link>
      </div>

      <div
        className="mt-4 flex snap-x gap-3 overflow-x-auto pb-3"
        aria-label="Saved marks"
        tabIndex={0}
      >
        {marks.map(mark => (
          <article
            key={mark.id}
            className="w-44 shrink-0 snap-start overflow-hidden rounded-2xl border border-border-secondary bg-background-secondary sm:w-52"
          >
            <div className={`relative h-32 bg-linear-to-br ${mark.tone}`}>
              <BookmarkSimpleIcon
                weight="fill"
                size={20}
                className="absolute right-3 top-3 text-white"
                aria-label="Saved mark"
              />
            </div>
            <div className="p-3">
              <h3 className="body-sm-m truncate text-text-primary">
                {mark.title}
              </h3>
              <p className="body-xs-r mt-1 truncate text-text-secondary">
                {mark.brand}
              </p>
              <p className="body-sm-m mt-3 text-text-primary">{mark.price}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="body-xs-r text-text-muted">
        Swipe to browse your saved marks.
      </p>
    </section>
  )
}

export { Profile }

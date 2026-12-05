import { CompassIcon, UserIcon } from '@phosphor-icons/react'
import { NavLink, useLocation, matchPath } from 'react-router-dom'
import { Container } from '../../shared/container/container'

const BottomNavigation = () => {
  const { pathname } = useLocation()
  const activeIndex = matchPath('/profile/*', pathname) ? 1 : 0

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 bottom-0 z-30"
    >
      <Container className="px-0 sm:px-0 lg:px-0">
        <div className="bg-white/95 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] backdrop-blur">
        <div className="relative mx-auto grid w-full max-w-sm grid-cols-2 py-2">
          <span
            aria-hidden="true"
            className="absolute inset-y-2 left-0 w-1/2 px-1 transition-transform duration-300 ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          >
            <span className="block h-full rounded-xl bg-zinc-100" />
          </span>
          {[
            { to: '/explore', label: 'Explore', Icon: CompassIcon },
            { to: '/profile', label: 'Profile', Icon: UserIcon },
          ].map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `relative flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600 ${
                  isActive ? 'text-zinc-950' : 'text-zinc-500'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={24}
                    weight={isActive ? 'fill' : 'regular'}
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>
        </div>
      </Container>
    </nav>
  )
}

export { BottomNavigation }

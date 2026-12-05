import { CompassIcon, UserIcon } from '@phosphor-icons/react'
import { NavLink, useLocation, matchPath } from 'react-router-dom'
import { Container } from '../../shared/container/container'

const BottomNavigation = () => {
  const { pathname } = useLocation()
  const activeIndex = matchPath('/profile/*', pathname) ? 1 : 0

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-4 z-30">
      <Container>
        <div className="mx-auto max-w-64 rounded-ino-pill border bg-ino-surface/90 shadow-ino-floating backdrop-blur-xl">
          <div className="relative mx-auto grid w-full grid-cols-2 py-1.5">
            <span
              aria-hidden="true"
              className="absolute inset-y-1.5 left-0 w-1/2 px-1 transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            >
              <span className="block h-full rounded-ino-pill bg-ino-surface-muted" />
            </span>
            {[
              { to: '/explore', label: 'Explore', Icon: CompassIcon },
              { to: '/profile', label: 'Profile', Icon: UserIcon },
            ].map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-ino-pill text-xs font-medium focus-visible:outline-none ${
                    isActive ? 'text-ino-purple' : 'text-ino-text-muted'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={20}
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

import { CompassIcon, UserIcon } from '@phosphor-icons/react'
import { NavLink, useLocation, matchPath } from 'react-router-dom'
import { Container } from '../../shared/container/container'

const BottomNavigation = () => {
  const { pathname } = useLocation()
  const activeIndex = matchPath('/profile/*', pathname) ? 1 : 0

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-4 z-30">
      <Container>
        <div className="mx-auto max-w-64 rounded-full bg-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-xl">
          <div className="relative mx-auto grid w-full grid-cols-2 py-1.5">
            <span
              aria-hidden="true"
              className="absolute inset-y-1.5 left-0 w-1/2 px-1 transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            >
              <span className="block h-full rounded-full bg-zinc-100" />
            </span>
            {[
              { to: '/explore', label: 'Explore', Icon: CompassIcon },
              { to: '/profile', label: 'Profile', Icon: UserIcon },
            ].map(({ to, label, Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-600 ${
                    isActive ? 'text-zinc-950' : 'text-zinc-500'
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

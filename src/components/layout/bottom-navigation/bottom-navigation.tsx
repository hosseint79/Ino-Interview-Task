import { CompassIcon, UserIcon } from '@phosphor-icons/react'
import { Link, useLocation, matchPath } from 'react-router-dom'
import { Container } from '../../shared/container/container'

const BottomNavigation = () => {
  const { pathname } = useLocation()
  const activeIndex = matchPath('/profile/*', pathname) ? 1 : 0

  return (
    <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-4 z-30">
      <Container>
        <div className="mx-auto max-w-64 rounded-full border border-border-secondary bg-background-secondary shadow-soft">
          <div className="relative mx-auto grid w-full grid-cols-2 p-1.5">
            <span
              aria-hidden="true"
              className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/2)] transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            >
              <span className="block h-full rounded-full bg-primary-100" />
            </span>
            {[
              { to: '/explore', label: 'Explore', Icon: CompassIcon },
              { to: '/profile', label: 'Profile', Icon: UserIcon },
            ].map(({ to, label, Icon }, index) => (
              <Link
                key={to}
                to={to}
                aria-current={activeIndex === index ? 'page' : undefined}
                className={`body-xs-m relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full ${
                  activeIndex === index
                    ? 'text-primary-500'
                    : 'text-text-secondary'
                }`}
              >
                <Icon
                  size={20}
                  weight={activeIndex === index ? 'fill' : 'regular'}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </nav>
  )
}

export { BottomNavigation }

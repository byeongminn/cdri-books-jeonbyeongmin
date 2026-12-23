import { Link, NavLink } from 'react-router'
import { ROUTES } from '@/shared/config'

const NAV_ITEMS = [
  { to: ROUTES.search, label: '도서 검색' },
  { to: ROUTES.favorites, label: '내가 찜한 책' },
]

export function Header() {
  return (
    <header className="relative h-20 pt-6 pl-40">
      <Link to={ROUTES.search} className="block w-fit text-title1">
        CERTICOS BOOKS
      </Link>
      <nav className="absolute top-6 left-191.75 flex gap-14 whitespace-nowrap">
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `border-b pt-0.75 pb-2 text-body1 ${isActive ? 'border-primary' : 'border-transparent'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

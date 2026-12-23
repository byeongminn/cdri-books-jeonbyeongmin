import { NavLink, Outlet } from 'react-router'
import { ROUTES } from '@/shared/config'

export function RootLayout() {
  return (
    <>
      <header>
        <span>CERTICOS BOOKS</span>
        <nav>
          <NavLink to={ROUTES.search}>도서 검색</NavLink>
          <NavLink to={ROUTES.favorites}>내가 찜한 책</NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

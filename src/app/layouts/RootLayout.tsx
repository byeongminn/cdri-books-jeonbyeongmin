import { Outlet } from 'react-router'
import { Header } from './Header'

export function RootLayout() {
  return (
    <>
      <Header />
      <main className="mx-auto w-240 py-20">
        <Outlet />
      </main>
    </>
  )
}

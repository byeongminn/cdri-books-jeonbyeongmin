import { createBrowserRouter } from 'react-router'
import { FavoritesPage } from '@/pages/favorites'
import { SearchPage } from '@/pages/search'
import { ROUTES } from '@/shared/config'
import { RootLayout } from './layouts/RootLayout'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: ROUTES.search, element: <SearchPage /> },
      { path: ROUTES.favorites, element: <FavoritesPage /> },
    ],
  },
])

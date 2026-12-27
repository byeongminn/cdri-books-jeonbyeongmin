import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Book } from '@/entities/book'

interface FavoriteState {
  favorites: Book[]
  toggleFavorite: (book: Book) => void
}

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (book) =>
        set(({ favorites }) => {
          const isFavorite = favorites.some(({ isbn }) => isbn === book.isbn)

          return {
            favorites: isFavorite
              ? favorites.filter(({ isbn }) => isbn !== book.isbn)
              : [book, ...favorites],
          }
        }),
    }),
    { name: 'favorite-books' },
  ),
)

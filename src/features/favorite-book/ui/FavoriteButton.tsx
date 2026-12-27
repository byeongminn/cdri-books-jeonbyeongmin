import type { Book } from '@/entities/book'
import { useFavoriteStore } from '../model/favorite-store'
import iconHeartFill from './icon-heart-fill.svg'
import iconHeartLine from './icon-heart-line.svg'

interface FavoriteButtonProps {
  book: Book
}

export function FavoriteButton({ book }: FavoriteButtonProps) {
  const isFavorite = useFavoriteStore(({ favorites }) =>
    favorites.some(({ isbn }) => isbn === book.isbn),
  )
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite)

  return (
    <button
      type="button"
      aria-label={`${book.title} 찜하기`}
      aria-pressed={isFavorite}
      onClick={() => toggleFavorite(book)}
      className="relative block size-full cursor-pointer after:absolute after:-inset-2"
    >
      <img
        src={isFavorite ? iconHeartFill : iconHeartLine}
        alt=""
        className="size-full"
      />
    </button>
  )
}

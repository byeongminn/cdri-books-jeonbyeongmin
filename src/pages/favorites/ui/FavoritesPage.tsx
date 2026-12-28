import { useState } from 'react'
import { BookList, type Book } from '@/entities/book'
import { FavoriteButton, useFavoriteStore } from '@/features/favorite-book'
import { useInfiniteScroll } from '@/shared/lib'
import { CountText, NoData } from '@/shared/ui'

const PAGE_SIZE = 10

const renderFavorite = (book: Book) => <FavoriteButton book={book} />

export function FavoritesPage() {
  const favorites = useFavoriteStore((state) => state.favorites)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const loadMoreRef = useInfiniteScroll(() =>
    setVisibleCount((prev) => prev + PAGE_SIZE),
  )

  return (
    <>
      <h1 className="mb-5 text-title2 text-text-title">내가 찜한 책</h1>
      <CountText label="찜한 책" count={favorites.length} />
      {favorites.length > 0 ? (
        <div className="mt-9">
          <BookList
            books={favorites.slice(0, visibleCount)}
            renderFavorite={renderFavorite}
          />
          {favorites.length > visibleCount && <div ref={loadMoreRef} />}
        </div>
      ) : (
        <div className="mt-30">
          <NoData message="찜한 책이 없습니다." />
        </div>
      )}
    </>
  )
}

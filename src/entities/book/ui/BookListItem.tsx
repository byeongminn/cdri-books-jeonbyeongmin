import { memo, useState, type ReactNode } from 'react'
import type { Book } from '../model/book'
import { BookDetail } from './BookDetail'
import { BookSummary } from './BookSummary'
import { DetailToggleButton } from './DetailToggleButton'

interface BookListItemProps {
  book: Book
  renderFavorite: (book: Book) => ReactNode
}

// 목록에 책이 추가될 때 기존 항목까지 다시 렌더링되지 않게 한다
export const BookListItem = memo(function BookListItem({
  book,
  renderFavorite,
}: BookListItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const favoriteButton = renderFavorite(book)

  return (
    <li className="relative border-b border-divider">
      {isOpen ? (
        <BookDetail book={book} favoriteButton={favoriteButton} />
      ) : (
        <BookSummary book={book} favoriteButton={favoriteButton} />
      )}
      <div className="absolute top-6.5 right-4">
        <DetailToggleButton
          isOpen={isOpen}
          onToggle={() => setIsOpen((prev) => !prev)}
        />
      </div>
    </li>
  )
})

import { useState, type ReactNode } from 'react'
import type { Book } from '../model/book'
import { BookDetail } from './BookDetail'
import { BookSummary } from './BookSummary'
import { DetailToggleButton } from './DetailToggleButton'

interface BookListItemProps {
  book: Book
  favoriteButton: ReactNode
}

export function BookListItem({ book, favoriteButton }: BookListItemProps) {
  const [isOpen, setIsOpen] = useState(false)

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
}

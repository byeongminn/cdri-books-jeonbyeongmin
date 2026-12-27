import type { ReactNode } from 'react'
import type { Book } from '../model/book'
import { BookListItem } from './BookListItem'

interface BookListProps {
  books: Book[]
  renderFavorite: (book: Book) => ReactNode
}

export function BookList({ books, renderFavorite }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem
          key={book.isbn}
          book={book}
          favoriteButton={renderFavorite(book)}
        />
      ))}
    </ul>
  )
}

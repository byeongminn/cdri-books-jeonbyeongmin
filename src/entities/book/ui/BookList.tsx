import type { Book } from '../model/book'
import { BookListItem } from './BookListItem'

interface BookListProps {
  books: Book[]
}

export function BookList({ books }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookListItem key={book.isbn} book={book} />
      ))}
    </ul>
  )
}

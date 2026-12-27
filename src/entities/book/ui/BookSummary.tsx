import type { ReactNode } from 'react'
import { ButtonLink } from '@/shared/ui'
import { getSellingPrice, type Book } from '../model/book'

interface BookSummaryProps {
  book: Book
  favoriteButton: ReactNode
}

export function BookSummary({ book, favoriteButton }: BookSummaryProps) {
  return (
    <div className="flex h-24.75 items-center pr-34.75 pl-12">
      <div className="relative h-17 w-12 shrink-0 bg-light-gray">
        {book.thumbnail && (
          <img
            src={book.thumbnail}
            alt=""
            loading="lazy"
            className="size-full object-cover"
          />
        )}
        <div className="absolute top-0 right-0 size-4">{favoriteButton}</div>
      </div>
      <div className="ml-12 flex w-102 items-center gap-4">
        <h2 className="truncate text-title3 leading-6">{book.title}</h2>
        <p className="max-w-1/3 shrink-0 truncate text-body2 leading-6 text-text-secondary">
          {book.authors.join(', ')}
        </p>
      </div>
      <p className="ml-auto text-title3">
        {getSellingPrice(book).toLocaleString()}원
      </p>
      <ButtonLink
        href={book.url}
        target="_blank"
        rel="noreferrer"
        className="ml-14 w-28.75"
      >
        구매하기
      </ButtonLink>
    </div>
  )
}

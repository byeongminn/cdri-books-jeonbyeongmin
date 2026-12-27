import { useState, type ReactNode } from 'react'
import { ButtonLink } from '@/shared/ui'
import type { Book } from '../model/book'

interface BookDetailProps {
  book: Book
  favoriteButton: ReactNode
}

export function BookDetail({ book, favoriteButton }: BookDetailProps) {
  const [isCoverFailed, setIsCoverFailed] = useState(false)
  const hasDiscount = book.salePrice !== null

  return (
    <div className="flex pt-6 pr-4 pb-9.75 pl-13.5">
      <div className="relative h-70 w-52.5 shrink-0 bg-light-gray">
        {book.thumbnail && (
          <img
            src={isCoverFailed ? book.thumbnail : book.cover}
            alt=""
            onError={() => setIsCoverFailed(true)}
            className="size-full object-cover"
          />
        )}
        <div className="absolute top-2 right-2 size-6">{favoriteButton}</div>
      </div>

      <div className="ml-8 w-90 pt-5">
        <div className="flex flex-wrap items-center gap-x-4">
          <h2 className="text-title3 leading-6.5">{book.title}</h2>
          <p className="text-body2 leading-5.5 text-text-subtitle">
            {book.authors.join(', ')}
          </p>
        </div>
        <h3 className="mt-4 text-body2-bold leading-6.5">책 소개</h3>
        <p className="mt-3 text-small leading-4 whitespace-pre-line">
          {book.contents || '책 소개가 없습니다.'}
        </p>
      </div>

      <div className="ml-auto flex w-60 flex-col justify-end">
        <div className="mb-7 flex flex-col items-end gap-2 pr-1">
          <p className="flex items-center gap-2">
            <span className="text-small text-text-subtitle">원가</span>
            <span
              className={`text-title3 leading-6.5 ${hasDiscount ? 'font-[350] line-through' : ''}`}
            >
              {book.price.toLocaleString()}원
            </span>
          </p>
          {hasDiscount && (
            <p className="flex items-center gap-2">
              <span className="text-small text-text-subtitle">할인가</span>
              <span className="text-title3 leading-6.5">
                {book.salePrice?.toLocaleString()}원
              </span>
            </p>
          )}
        </div>
        <ButtonLink href={book.url} target="_blank" rel="noreferrer">
          구매하기
        </ButtonLink>
      </div>
    </div>
  )
}

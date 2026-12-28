import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query'
import { searchBooks, type SearchBooksResponse } from '@/shared/api'
import type { SearchCondition } from '../model/search-condition'
import { toBook } from './to-book'

const STALE_TIME = 1000 * 60 * 5

function selectBooks({ pages }: InfiniteData<SearchBooksResponse, number>) {
  const books = pages.flatMap((page) => page.documents.map(toBook))
  const uniqueBooks = new Map(books.map((book) => [book.isbn, book]))

  return {
    books: [...uniqueBooks.values()],
    totalCount: pages[0].meta.total_count,
  }
}

export function useSearchBooks({ query, target }: SearchCondition) {
  return useInfiniteQuery({
    queryKey: ['books', 'search', { query, target }],
    queryFn: ({ pageParam, signal }) =>
      searchBooks({ query, target, page: pageParam, signal }),
    initialPageParam: 1,
    getNextPageParam: ({ meta, documents }, _pages, lastPage) =>
      meta.is_end || documents.length === 0 ? undefined : lastPage + 1,
    select: selectBooks,
    enabled: query !== '',
    staleTime: STALE_TIME,
  })
}

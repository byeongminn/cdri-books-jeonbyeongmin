import { useSearchParams } from 'react-router'
import { BookList } from '@/entities/book'
import { FavoriteButton } from '@/features/favorite-book'
import { useInfiniteScroll } from '@/shared/lib'
import { Button, CountText, NoData } from '@/shared/ui'
import { useSearchBooks } from '../api/use-search-books'
import { SearchBox } from './SearchBox'

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const keyword = searchParams.get('keyword') ?? ''

  const {
    data,
    isLoading,
    isLoadingError,
    refetch,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = useSearchBooks(keyword)
  const books = data?.books ?? []

  const loadMoreRef = useInfiniteScroll(fetchNextPage)

  const renderEmpty = () => {
    if (isLoading) {
      return <p className="text-center text-caption">검색 중입니다.</p>
    }

    if (isLoadingError) {
      return (
        <div className="flex flex-col items-center gap-6">
          <p className="text-caption">책을 불러오지 못했습니다.</p>
          <Button onClick={() => refetch()}>다시 시도</Button>
        </div>
      )
    }

    return <NoData message="검색된 결과가 없습니다." />
  }

  const renderLoadMore = () => {
    if (isFetchingNextPage) {
      return <p className="text-caption">불러오는 중입니다.</p>
    }

    if (isFetchNextPageError) {
      return <Button onClick={() => fetchNextPage()}>다시 시도</Button>
    }

    return hasNextPage && <div ref={loadMoreRef} />
  }

  return (
    <>
      <h1 className="mb-7 text-title2 text-text-title">도서 검색</h1>
      <SearchBox
        key={keyword}
        defaultKeyword={keyword}
        onSearch={(keyword) => setSearchParams({ keyword })}
      />
      <div className="mt-6 h-6">
        {!isLoading && !isLoadingError && (
          <CountText label="도서 검색 결과" count={data?.totalCount ?? 0} />
        )}
      </div>
      {books.length > 0 ? (
        <div className="mt-9">
          <BookList
            books={books}
            renderFavorite={(book) => <FavoriteButton book={book} />}
          />
          <div className="mt-10 flex justify-center">{renderLoadMore()}</div>
        </div>
      ) : (
        <div className="mt-30">{renderEmpty()}</div>
      )}
    </>
  )
}

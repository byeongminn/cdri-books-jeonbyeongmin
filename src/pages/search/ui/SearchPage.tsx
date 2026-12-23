import { CountText, NoData } from '@/shared/ui'

export function SearchPage() {
  return (
    <>
      <h1 className="mb-5 text-title2 text-text-title">도서 검색</h1>
      <CountText label="도서 검색 결과" count={0} />
      <div className="mt-30">
        <NoData message="검색된 결과가 없습니다." />
      </div>
    </>
  )
}

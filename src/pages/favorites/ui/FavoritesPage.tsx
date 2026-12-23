import { CountText, NoData } from '@/shared/ui'

export function FavoritesPage() {
  return (
    <>
      <h1 className="mb-5 text-title2 text-text-title">내가 찜한 책</h1>
      <CountText label="찜한 책" count={0} />
      <div className="mt-30">
        <NoData message="찜한 책이 없습니다." />
      </div>
    </>
  )
}

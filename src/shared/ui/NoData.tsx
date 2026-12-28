import iconBook from './icon-book.webp'

interface NoDataProps {
  message: string
}

export function NoData({ message }: NoDataProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <img src={iconBook} alt="" className="size-20 object-cover" />
      <p className="text-caption text-text-secondary">{message}</p>
    </div>
  )
}

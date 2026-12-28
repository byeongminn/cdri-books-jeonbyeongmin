import iconRemove from './icon-remove.svg'

interface SearchHistoryProps {
  keywords: string[]
  onSelect: (keyword: string) => void
  onRemove: (keyword: string) => void
}

export function SearchHistory({
  keywords,
  onSelect,
  onRemove,
}: SearchHistoryProps) {
  return (
    <ul
      aria-label="검색 기록"
      onMouseDown={(event) => event.preventDefault()}
      className="pt-1.75 pb-4"
    >
      {keywords.map((keyword) => (
        <li key={keyword} className="flex h-10 items-center pr-6.25">
          <button
            type="button"
            onClick={() => onSelect(keyword)}
            className="h-full min-w-0 flex-1 cursor-pointer truncate pr-4 pl-12.75 text-left text-caption leading-6 text-text-subtitle"
          >
            {keyword}
          </button>
          <button
            type="button"
            aria-label={`${keyword} 검색 기록 삭제`}
            onClick={() => onRemove(keyword)}
            className="shrink-0 cursor-pointer"
          >
            <img src={iconRemove} alt="" />
          </button>
        </li>
      ))}
    </ul>
  )
}

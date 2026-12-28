import {
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type SubmitEvent,
} from 'react'
import { useSearchHistoryStore } from '../model/search-history-store'
import iconSearch from './icon-search.svg'
import { SearchHistory } from './SearchHistory'

interface SearchBoxProps {
  defaultKeyword: string
  onSearch: (keyword: string) => void
}

export function SearchBox({ defaultKeyword, onSearch }: SearchBoxProps) {
  const [keyword, setKeyword] = useState(defaultKeyword)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { searchHistory, addSearchHistory, removeSearchHistory } =
    useSearchHistoryStore()

  const search = (nextKeyword: string) => {
    const trimmedKeyword = nextKeyword.trim()
    if (!trimmedKeyword) return

    setKeyword(trimmedKeyword)
    setIsHistoryOpen(false)
    addSearchHistory(trimmedKeyword)
    onSearch(trimmedKeyword)
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    search(keyword)
  }

  const handleRemove = (target: string) => {
    removeSearchHistory(target)
    inputRef.current?.focus()
  }

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsHistoryOpen(false)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Escape') {
      setIsHistoryOpen(false)
    }
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      className="relative z-10 h-12.5 w-120"
    >
      <div className="rounded-3xl bg-light-gray outline-primary focus-within:outline">
        <div className="flex h-12.5 items-center gap-2.75 px-2.5">
          <img src={iconSearch} alt="" className="size-7.5" />
          <input
            ref={inputRef}
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            onFocus={() => setIsHistoryOpen(true)}
            onClick={() => setIsHistoryOpen(true)}
            placeholder="검색어를 입력하세요"
            aria-label="검색어"
            autoComplete="off"
            className="h-full flex-1 text-caption text-black outline-none placeholder:text-text-subtitle"
          />
        </div>
        {isHistoryOpen && searchHistory.length > 0 && (
          <SearchHistory
            keywords={searchHistory}
            onSelect={search}
            onRemove={handleRemove}
          />
        )}
      </div>
    </form>
  )
}

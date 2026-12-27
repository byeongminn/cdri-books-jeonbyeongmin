import type { SubmitEvent } from 'react'
import iconSearch from './icon-search.svg'

interface SearchBoxProps {
  defaultKeyword: string
  onSearch: (keyword: string) => void
}

export function SearchBox({ defaultKeyword, onSearch }: SearchBoxProps) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const keyword = String(formData.get('keyword')).trim()

    if (keyword) {
      onSearch(keyword)
    }
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex h-12.5 w-120 items-center gap-2.75 rounded-full bg-light-gray px-2.5 outline-primary focus-within:outline"
    >
      <img src={iconSearch} alt="" className="size-7.5" />
      <input
        name="keyword"
        defaultValue={defaultKeyword}
        placeholder="검색어를 입력하세요"
        aria-label="검색어"
        autoComplete="off"
        className="h-full flex-1 text-caption text-black outline-none placeholder:text-text-subtitle"
      />
    </form>
  )
}

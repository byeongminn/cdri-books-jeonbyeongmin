import { useState, type SubmitEvent } from 'react'
import { Button, Select } from '@/shared/ui'
import {
  SEARCH_TARGET_OPTIONS,
  type SearchCondition,
} from '../model/search-condition'

interface DetailSearchFormProps {
  defaultCondition: SearchCondition
  onSearch: (condition: SearchCondition) => void
}

export function DetailSearchForm({
  defaultCondition,
  onSearch,
}: DetailSearchFormProps) {
  const [target, setTarget] = useState(defaultCondition.target ?? 'title')
  const [query, setQuery] = useState(
    defaultCondition.target ? defaultCondition.query : '',
  )

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedQuery = query.trim()
    if (trimmedQuery) {
      onSearch({ query: trimmedQuery, target })
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-1">
        <Select
          label="검색 조건"
          options={SEARCH_TARGET_OPTIONS}
          value={target}
          onChange={setTarget}
        />
        <input
          autoFocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="검색어 입력"
          aria-label="상세 검색어"
          autoComplete="off"
          className="h-9 w-52 border-b border-primary px-2.5 text-body2 text-black outline-none placeholder:text-text-subtitle"
        />
      </div>
      <Button type="submit" size="sm" className="mt-4 w-full">
        검색하기
      </Button>
    </form>
  )
}

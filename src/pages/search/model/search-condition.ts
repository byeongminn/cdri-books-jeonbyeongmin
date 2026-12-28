import type { SearchBooksTarget } from '@/shared/api'

export interface SearchCondition {
  query: string
  /** 없으면 전체 검색, 있으면 상세 검색 */
  target?: SearchBooksTarget
}

export const SEARCH_TARGET_OPTIONS: {
  value: SearchBooksTarget
  label: string
}[] = [
  { value: 'title', label: '제목' },
  { value: 'person', label: '저자명' },
  { value: 'publisher', label: '출판사' },
]

export function parseSearchCondition(params: URLSearchParams): SearchCondition {
  for (const { value: target } of SEARCH_TARGET_OPTIONS) {
    const query = params.get(target)
    if (query) return { query, target }
  }

  return { query: params.get('keyword') ?? '' }
}

export function toSearchParams({ query, target }: SearchCondition) {
  return { [target ?? 'keyword']: query }
}

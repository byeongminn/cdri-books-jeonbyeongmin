const SEARCH_BOOKS_URL = 'https://dapi.kakao.com/v3/search/book'
const PAGE_SIZE = 10

export interface BookDto {
  title: string
  contents: string
  url: string
  isbn: string
  datetime: string
  authors: string[]
  publisher: string
  translators: string[]
  price: number
  sale_price: number
  thumbnail: string
  status: string
}

export interface SearchBooksResponse {
  meta: {
    total_count: number
    pageable_count: number
    is_end: boolean
  }
  documents: BookDto[]
}

export type SearchBooksTarget = 'title' | 'person' | 'publisher'

interface SearchBooksParams {
  query: string
  target?: SearchBooksTarget
  page: number
  signal?: AbortSignal
}

export async function searchBooks({
  query,
  target,
  page,
  signal,
}: SearchBooksParams): Promise<SearchBooksResponse> {
  const params = new URLSearchParams({
    query,
    page: String(page),
    size: String(PAGE_SIZE),
  })

  if (target) {
    params.set('target', target)
  }

  const response = await fetch(`${SEARCH_BOOKS_URL}?${params}`, {
    headers: {
      Authorization: `KakaoAK ${import.meta.env.VITE_KAKAO_REST_API_KEY}`,
    },
    signal,
  })

  if (!response.ok) {
    throw new Error(`책 검색 요청에 실패했습니다. (${response.status})`)
  }

  return response.json()
}

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_HISTORY_COUNT = 8

interface SearchHistoryState {
  searchHistory: string[]
  addSearchHistory: (keyword: string) => void
  removeSearchHistory: (keyword: string) => void
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      searchHistory: [],
      addSearchHistory: (keyword) =>
        set(({ searchHistory }) => ({
          searchHistory: [
            keyword,
            ...searchHistory.filter((item) => item !== keyword),
          ].slice(0, MAX_HISTORY_COUNT),
        })),
      removeSearchHistory: (keyword) =>
        set(({ searchHistory }) => ({
          searchHistory: searchHistory.filter((item) => item !== keyword),
        })),
    }),
    { name: 'search-history' },
  ),
)

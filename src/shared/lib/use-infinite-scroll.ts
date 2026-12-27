import { useCallback } from 'react'

const ROOT_MARGIN = '300px'

export function useInfiniteScroll(onLoadMore: () => void) {
  return useCallback(
    (element: HTMLElement | null) => {
      if (!element) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) onLoadMore()
        },
        { rootMargin: ROOT_MARGIN },
      )

      observer.observe(element)
      return () => observer.disconnect()
    },
    [onLoadMore],
  )
}

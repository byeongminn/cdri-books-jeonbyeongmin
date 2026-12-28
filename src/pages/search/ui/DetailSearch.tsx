import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Button } from '@/shared/ui'
import type { SearchCondition } from '../model/search-condition'
import { DetailSearchForm } from './DetailSearchForm'
import iconClose from './icon-close.svg'

interface DetailSearchProps {
  condition: SearchCondition
  onSearch: (condition: SearchCondition) => void
}

export function DetailSearch({ condition, onSearch }: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [isOpen])

  const closeAndRestoreFocus = () => {
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      closeAndRestoreFocus()
    }
  }

  const handleSearch = (nextCondition: SearchCondition) => {
    setIsOpen(false)
    onSearch(nextCondition)
  }

  return (
    <div ref={containerRef} className="relative">
      <Button
        ref={triggerRef}
        variant="outline"
        size="sm"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        상세검색
      </Button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="상세 검색"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          className="absolute top-full left-1/2 z-20 mt-3.75 h-40 w-90 -translate-x-1/2 rounded-lg bg-white px-6 pt-9 shadow-[0_4px_14px_6px_#97979726] outline-none"
        >
          <DetailSearchForm
            defaultCondition={condition}
            onSearch={handleSearch}
          />
          <button
            type="button"
            aria-label="닫기"
            onClick={closeAndRestoreFocus}
            className="absolute top-2 right-2 flex size-5 cursor-pointer items-center justify-center"
          >
            <img src={iconClose} alt="" />
          </button>
        </div>
      )}
    </div>
  )
}

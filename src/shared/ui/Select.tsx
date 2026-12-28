import { useId, useState, type KeyboardEvent } from 'react'
import iconSelectArrow from './icon-select-arrow.svg'

interface SelectOption<T extends string> {
  value: T
  label: string
}

interface SelectProps<T extends string> {
  label: string
  options: SelectOption<T>[]
  value: T
  onChange: (value: NoInfer<T>) => void
}

export function Select<T extends string>({
  label,
  options,
  value,
  onChange,
}: SelectProps<T>) {
  const id = useId()
  const [isOpen, setIsOpen] = useState(false)
  // 키보드로 가리키는 항목. -1이면 없음
  const [activeIndex, setActiveIndex] = useState(-1)

  const selectedOption = options.find((option) => option.value === value)
  const otherOptions = options.filter((option) => option.value !== value)

  const open = (index: number) => {
    setIsOpen(true)
    setActiveIndex(index)
  }

  const close = () => {
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const select = (option: SelectOption<T>) => {
    onChange(option.value)
    close()
  }

  // 버튼에서 Enter와 Space를 누르면 click 이벤트가 발생한다
  const handleClick = () => {
    if (!isOpen) {
      open(-1)
    } else if (activeIndex >= 0) {
      select(otherOptions[activeIndex])
    } else {
      close()
    }
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      open(Math.min(activeIndex + 1, otherOptions.length - 1))
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault()
      open(Math.max(activeIndex - 1, 0))
    }

    if (event.key === 'Escape' && isOpen) {
      event.stopPropagation() // 바깥 팝업까지 닫히지 않게 한다
      close()
    }
  }

  return (
    <div className="relative w-25">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-list`}
        aria-activedescendant={
          activeIndex >= 0 ? `${id}-${activeIndex}` : undefined
        }
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onBlur={close}
        className="flex h-9 w-full cursor-pointer items-center justify-between border-b border-divider pr-1 pl-2 text-body2-bold"
      >
        {selectedOption?.label}
        <img
          src={iconSelectArrow}
          alt=""
          className={`origin-[9.25px_11px] transition-transform ${isOpen ? '-rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label={label}
          onMouseDown={(event) => event.preventDefault()}
          className="absolute top-full z-10 mt-1.5 w-full bg-white shadow-[0_0_4px_#00000040]"
        >
          {otherOptions.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-${index}`}
              role="option"
              aria-selected={false}
              onClick={() => select(option)}
              className={`flex h-7.5 cursor-pointer items-center px-2 text-body2 text-text-subtitle hover:bg-light-gray ${index === activeIndex ? 'bg-light-gray' : ''}`}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

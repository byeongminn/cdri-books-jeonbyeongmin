import { Button } from '@/shared/ui'
import iconChevron from './icon-chevron.svg'

interface DetailToggleButtonProps {
  isOpen: boolean
  onToggle: () => void
}

export function DetailToggleButton({
  isOpen,
  onToggle,
}: DetailToggleButtonProps) {
  return (
    <Button
      variant="secondary"
      aria-expanded={isOpen}
      onClick={onToggle}
      className="w-28.75 gap-2"
    >
      상세보기
      <img
        src={iconChevron}
        alt=""
        className={`transition-transform ${isOpen ? '-rotate-90' : 'rotate-90'}`}
      />
    </Button>
  )
}

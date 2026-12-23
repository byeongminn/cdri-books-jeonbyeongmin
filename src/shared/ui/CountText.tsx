interface CountTextProps {
  label: string
  count: number
}

export function CountText({ label, count }: CountTextProps) {
  return (
    <p className="flex gap-4 text-caption leading-6">
      <span>{label}</span>
      <span>
        총 <span className="text-primary">{count.toLocaleString()}</span>건
      </span>
    </p>
  )
}

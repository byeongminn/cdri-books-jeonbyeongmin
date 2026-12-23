import type { ComponentProps } from 'react'

const VARIANT_CLASS = {
  primary: 'bg-primary text-white',
  secondary: 'bg-light-gray text-text-secondary',
  outline: 'border border-text-subtitle text-text-subtitle',
}

const SIZE_CLASS = {
  md: 'h-12 px-5 text-caption',
  sm: 'h-9 px-2.5 text-body2',
}

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof VARIANT_CLASS
  size?: keyof typeof SIZE_CLASS
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center rounded-lg whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`}
      {...props}
    />
  )
}

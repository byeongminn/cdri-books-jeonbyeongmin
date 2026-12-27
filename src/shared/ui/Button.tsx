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

interface ButtonStyleProps {
  variant?: keyof typeof VARIANT_CLASS
  size?: keyof typeof SIZE_CLASS
  className?: string
}

function getButtonClass({
  variant = 'primary',
  size = 'md',
  className = '',
}: ButtonStyleProps) {
  return `inline-flex cursor-pointer items-center justify-center rounded-lg whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`
}

type ButtonProps = ComponentProps<'button'> & ButtonStyleProps

export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClass({ variant, size, className })}
      {...props}
    />
  )
}

type ButtonLinkProps = ComponentProps<'a'> & ButtonStyleProps

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={getButtonClass({ variant, size, className })} {...props} />
  )
}

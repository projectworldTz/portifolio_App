import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'

interface BaseProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

interface ButtonAsLink extends BaseProps {
  to: string
  href?: never
}

interface ButtonAsExternalLink extends BaseProps {
  href: string
  to?: never
}

interface ButtonAsButton extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  to?: undefined
}

type ButtonProps = ButtonAsLink | ButtonAsExternalLink | ButtonAsButton

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'premium-shine bg-neutral-950 text-white shadow-[0_10px_30px_-10px_rgba(15,23,42,.55)] ring-1 ring-inset ring-white/10 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-[0_16px_40px_-12px_rgba(79,70,229,.6)]',
  secondary:
    'border border-neutral-900/10 bg-white text-neutral-900 shadow-[0_1px_2px_rgba(15,23,42,.05)] hover:-translate-y-0.5 hover:border-neutral-900/20 hover:shadow-[0_10px_26px_-12px_rgba(15,23,42,.25)]',
  ghost: 'text-neutral-700 hover:bg-neutral-900/5',
}

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-[-0.01em] transition-all duration-300 active:translate-y-0 active:scale-[.98]'

export default function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    )
  }

  if ('href' in props && props.href) {
    return <a href={props.href} target="_blank" rel="noreferrer" className={classes}>{children}</a>
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>

  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  )
}

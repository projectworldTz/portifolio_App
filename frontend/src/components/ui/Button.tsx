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
  primary: 'btn btn-primary',
  secondary: 'btn btn-secondary',
  ghost: 'btn btn-ghost',
}

const BASE_CLASSES = 'group px-6 py-3'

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

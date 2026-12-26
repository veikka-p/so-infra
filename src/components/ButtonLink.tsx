import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type ButtonLinkProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}

const variants = {
  primary:
    'bg-brand text-charcoal hover:bg-white hover:text-charcoal border-2 border-brand',
  secondary:
    'bg-transparent text-white border-2 border-white hover:bg-white hover:text-charcoal',
  ghost:
    'bg-white text-charcoal border-2 border-charcoal hover:bg-charcoal hover:text-white',
}

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  className = '',
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center px-5 py-3 text-sm font-semibold tracking-wide transition-colors duration-150 ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  )
}

import { clsx } from 'clsx'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'featured' | 'free' | 'online' | 'sold-out' | 'default'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 text-xs font-body font-medium px-2.5 py-1 rounded-chip',
        {
          'bg-golden-amber text-velvet-espresso': variant === 'featured',
          'bg-jade-green text-linen-mist': variant === 'free',
          'bg-soft-sage text-velvet-espresso': variant === 'online',
          'bg-warm-umber text-linen-mist opacity-70': variant === 'sold-out',
          'bg-warm-parchment text-velvet-espresso': variant === 'default',
        },
        className,
      )}
    >
      {children}
    </span>
  )
}

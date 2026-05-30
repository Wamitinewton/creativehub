import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import type { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={clsx(
        'inline-flex items-center justify-center gap-2 font-body font-medium rounded-button',
        'cursor-pointer select-none transition-colors duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-sienna',
        {
          'text-sm px-3 py-1.5': size === 'sm',
          'text-sm px-5 py-2.5': size === 'md',
          'text-base px-6 py-3': size === 'lg',
          'bg-burnt-sienna text-linen-mist hover:bg-coral-blush': variant === 'primary',
          'bg-jade-green text-linen-mist hover:bg-deep-forest': variant === 'secondary',
          'bg-transparent text-velvet-espresso hover:bg-warm-parchment border border-warm-parchment': variant === 'outline',
          'bg-transparent text-velvet-espresso hover:bg-warm-parchment': variant === 'ghost',
          'w-full': fullWidth,
        },
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}

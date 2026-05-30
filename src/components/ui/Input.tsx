import { Search } from 'lucide-react'
import { clsx } from 'clsx'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: boolean
  className?: string
}

export function Input({ icon = false, className, ...props }: InputProps) {
  return (
    <div className="relative w-full">
      {icon && (
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-sage pointer-events-none"
        />
      )}
      <input
        className={clsx(
          'w-full font-body text-sm text-velvet-espresso placeholder:text-soft-sage',
          'bg-linen-mist border border-soft-sage rounded-button',
          'transition-colors duration-150',
          'focus:outline-none focus:border-jade-green focus:ring-2 focus:ring-jade-green/20',
          icon ? 'pl-11 pr-4 py-3' : 'px-4 py-3',
          className,
        )}
        {...props}
      />
    </div>
  )
}

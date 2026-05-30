import { clsx } from 'clsx'

interface TagProps {
  label: string
  onClick?: () => void
  active?: boolean
}

export function Tag({ label, onClick, active = false }: TagProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'text-xs font-body font-medium px-3 py-1 rounded-chip transition-colors duration-150',
        'border cursor-pointer',
        active
          ? 'bg-velvet-espresso text-cloud-dancer border-velvet-espresso'
          : 'bg-transparent text-warm-umber border-soft-sage hover:border-velvet-espresso hover:text-velvet-espresso',
      )}
    >
      #{label}
    </button>
  )
}

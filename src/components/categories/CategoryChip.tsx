import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { clsx } from 'clsx'
import type { Category } from '@/types'

interface CategoryChipProps {
  category: Category
  active?: boolean
  onClick?: () => void
}

export function CategoryChip({ category, active = false, onClick }: CategoryChipProps) {
  const IconComponent = (Icons as Record<string, React.FC<{ size?: number; className?: string }>>)[category.icon] ?? Icons.Tag

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.12 }}
      onClick={onClick}
      className={clsx(
        'flex items-center gap-2 px-4 py-2 rounded-chip text-sm font-body font-medium',
        'whitespace-nowrap transition-colors duration-150 cursor-pointer border',
        active
          ? 'bg-velvet-espresso text-linen-mist border-velvet-espresso'
          : 'bg-linen-mist text-velvet-espresso border-soft-sage hover:border-jade-green hover:bg-warm-parchment',
      )}
      aria-pressed={active}
    >
      <IconComponent size={15} className={active ? 'text-golden-amber' : 'text-jade-green'} />
      {category.label}
    </motion.button>
  )
}

import { motion } from 'framer-motion'
import { CategoryChip } from './CategoryChip'
import type { Category } from '@/types'

interface CategoryNavProps {
  categories: Category[]
  activeId: string | null
  onSelect: (id: string | null) => void
}

export function CategoryNav({ categories, activeId, onSelect }: CategoryNavProps) {
  return (
    <div className="relative">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.12 }}
          onClick={() => onSelect(null)}
          className={`flex items-center gap-2 px-4 py-2 rounded-chip text-sm font-body font-medium whitespace-nowrap transition-colors duration-150 border cursor-pointer ${
            activeId === null
              ? 'bg-velvet-espresso text-linen-mist border-velvet-espresso'
              : 'bg-linen-mist text-velvet-espresso border-soft-sage hover:border-jade-green hover:bg-warm-parchment'
          }`}
          aria-pressed={activeId === null}
        >
          All Events
        </motion.button>

        {categories.map((cat) => (
          <CategoryChip
            key={cat.id}
            category={cat}
            active={activeId === cat.id}
            onClick={() => onSelect(activeId === cat.id ? null : cat.id)}
          />
        ))}
      </div>

      <div className="absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-cloud-dancer to-transparent pointer-events-none" />
    </div>
  )
}

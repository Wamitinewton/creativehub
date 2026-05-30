import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { useRef } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  resultCount?: number
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search events, organizers, cities…',
  resultCount,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="w-full">
      <div className="relative">
        <Search
          size={20}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-soft-sage pointer-events-none"
        />
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search events"
          className="w-full pl-14 pr-12 py-4 text-base font-body text-velvet-espresso placeholder:text-soft-sage
            bg-linen-mist border-2 border-soft-sage/50 rounded-[1rem]
            focus:outline-none focus:border-jade-green focus:ring-4 focus:ring-jade-green/10
            transition-all duration-200"
        />
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              onClick={() => { onChange(''); inputRef.current?.focus() }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-soft-sage hover:text-velvet-espresso transition-colors"
              aria-label="Clear search"
            >
              <X size={18} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {value && resultCount !== undefined && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 pl-2 text-sm font-body text-warm-umber"
          >
            {resultCount === 0
              ? 'No events found — try a different search'
              : `${resultCount} event${resultCount !== 1 ? 's' : ''} found`}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

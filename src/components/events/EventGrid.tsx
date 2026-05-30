import { AnimatePresence, motion } from 'framer-motion'
import { EventCard } from './EventCard'
import type { Event } from '@/types'

interface EventGridProps {
  events: Event[]
  emptyMessage?: string
}

export function EventGrid({ events, emptyMessage = 'No events found.' }: EventGridProps) {
  if (events.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center py-24"
      >
        <div className="text-6xl mb-4" aria-hidden>🔭</div>
        <p className="font-display text-2xl text-velvet-espresso mb-2">Nothing here yet.</p>
        <p className="font-body text-warm-umber text-base max-w-xs mx-auto">{emptyMessage}</p>
      </motion.div>
    )
  }

  return (
    <AnimatePresence mode="wait">
      <div
        key={events.map((e) => e.id).join(',')}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {events.map((event, index) => (
          <EventCard key={event.id} event={event} index={index} />
        ))}
      </div>
    </AnimatePresence>
  )
}

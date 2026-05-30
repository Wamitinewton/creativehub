import { motion } from 'framer-motion'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Tag } from '@/components/ui/Tag'
import { EventMeta } from './EventMeta'
import { PartnerRow } from './PartnerRow'
import type { Event } from '@/types'

interface EventCardProps {
  event: Event
  index?: number
}

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: 'easeOut' },
  }),
}

export function EventCard({ event, index = 0 }: EventCardProps) {
  const isSoldOut = event.attendeeCount >= event.capacity

  return (
    <motion.article
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      variants={cardVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative bg-linen-mist rounded-card overflow-hidden cursor-pointer"
      style={{ boxShadow: 'var(--shadow-card)' }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-card-hover)'
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-card)'
      }}
      role="button"
      tabIndex={0}
      aria-label={`View event: ${event.title}`}
    >
      <div className="relative h-48 overflow-hidden bg-warm-parchment">
        <img
          src={event.coverImage}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-shadow/40 to-transparent" />

        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {event.isFeatured && <Badge variant="featured">★ Featured</Badge>}
          {event.isFree && <Badge variant="free">Free</Badge>}
          {event.location.isOnline && <Badge variant="online">Online</Badge>}
          {isSoldOut && <Badge variant="sold-out">Sold Out</Badge>}
        </div>

        {!event.isFree && !isSoldOut && (
          <div className="absolute bottom-3 right-3">
            <span className="font-mono text-sm font-medium text-linen-mist bg-ink-shadow/60 px-2 py-1 rounded">
              {event.currency} {event.ticketPrice}
            </span>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <Avatar
            src={event.organizer.avatarUrl}
            alt={event.organizer.name}
            size="xs"
            verified={event.organizer.verified}
          />
          <span className="text-xs font-body text-warm-umber truncate">{event.organizer.name}</span>
        </div>

        <h3 className="font-display font-semibold text-lg text-velvet-espresso leading-snug line-clamp-2 group-hover:text-burnt-sienna transition-colors duration-200">
          {event.title}
        </h3>

        <p className="text-sm text-warm-umber leading-relaxed line-clamp-2 font-body">
          {event.tagline}
        </p>

        <EventMeta event={event} compact />

        {event.tags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap">
            {event.tags.slice(0, 3).map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        )}

        {event.partners.length > 0 && (
          <div className="pt-2 border-t border-soft-sage/30">
            <PartnerRow partners={event.partners} maxVisible={3} />
          </div>
        )}
      </div>
    </motion.article>
  )
}

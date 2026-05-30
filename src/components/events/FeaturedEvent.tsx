import { motion } from 'framer-motion'
import { CalendarDays, MapPin, Users, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { PartnerRow } from './PartnerRow'
import type { Event } from '@/types'

interface FeaturedEventProps {
  event: Event
}

export function FeaturedEvent({ event }: FeaturedEventProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative rounded-[1.5rem] overflow-hidden min-h-[480px] flex items-end"
      style={{ boxShadow: 'var(--shadow-feature)' }}
      aria-label={`Featured event: ${event.title}`}
    >
      <img
        src={event.coverImage}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-ink-shadow/90 via-ink-shadow/40 to-transparent" />

      <div className="relative z-10 p-8 md:p-12 w-full max-w-3xl">
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <Badge variant="featured">★ Featured Event</Badge>
          {event.isFree ? (
            <Badge variant="free">Free</Badge>
          ) : (
            <span className="font-mono text-sm text-linen-mist/80">
              {event.currency} {event.ticketPrice}
            </span>
          )}
        </div>

        <h2 className="font-display text-3xl md:text-5xl font-bold text-linen-mist leading-tight mb-3 text-balance">
          {event.title}
        </h2>

        <p className="font-body text-base text-linen-mist/80 mb-6 max-w-xl leading-relaxed">
          {event.tagline}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6 text-linen-mist/70 text-sm font-body">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={15} />
            {format(new Date(event.date), 'EEE, MMM d, yyyy · h:mm a')}
          </span>
          <span className="hidden sm:block text-linen-mist/30">·</span>
          <span className="flex items-center gap-1.5">
            <MapPin size={15} />
            {event.location.isOnline ? 'Online Event' : `${event.location.venue}, ${event.location.city}`}
          </span>
          <span className="hidden sm:block text-linen-mist/30">·</span>
          <span className="flex items-center gap-1.5">
            <Users size={15} />
            {event.attendeeCount.toLocaleString()} going
          </span>
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <Button variant="primary" size="lg" className="gap-2">
            Get Tickets <ArrowRight size={16} />
          </Button>
          <div className="flex items-center gap-2">
            <Avatar
              src={event.organizer.avatarUrl}
              alt={event.organizer.name}
              size="sm"
              verified={event.organizer.verified}
            />
            <span className="text-sm font-body text-linen-mist/70">by {event.organizer.name}</span>
          </div>
        </div>

        {event.partners.length > 0 && (
          <div className="mt-6 pt-5 border-t border-linen-mist/20">
            <PartnerRow partners={event.partners} maxVisible={4} />
          </div>
        )}
      </div>
    </motion.section>
  )
}

import { CalendarDays, MapPin, Users } from 'lucide-react'
import { format } from 'date-fns'
import type { Event } from '@/types'

interface EventMetaProps {
  event: Event
  compact?: boolean
}

export function EventMeta({ event, compact = false }: EventMetaProps) {
  const dateLabel = format(new Date(event.date), compact ? 'MMM d' : 'EEE, MMM d · h:mm a')
  const locationLabel = event.location.isOnline
    ? 'Online Event'
    : `${event.location.venue}, ${event.location.city}`

  return (
    <div className={`flex flex-col gap-${compact ? '1' : '2'}`}>
      <div className="flex items-center gap-1.5 text-warm-umber">
        <CalendarDays size={compact ? 12 : 14} className="shrink-0" />
        <span className={`${compact ? 'text-xs' : 'text-sm'} font-body`}>{dateLabel}</span>
      </div>
      <div className="flex items-center gap-1.5 text-warm-umber">
        <MapPin size={compact ? 12 : 14} className="shrink-0" />
        <span className={`${compact ? 'text-xs' : 'text-sm'} font-body truncate`}>{locationLabel}</span>
      </div>
      {!compact && (
        <div className="flex items-center gap-1.5 text-soft-sage">
          <Users size={14} className="shrink-0" />
          <span className="text-sm font-body">
            {event.attendeeCount.toLocaleString()} attending
          </span>
        </div>
      )}
    </div>
  )
}

import { useState, useMemo } from 'react'
import type { Event } from '@/types'

export function useSearch(events: Event[]) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    if (!query.trim()) return events
    const lower = query.toLowerCase()
    return events.filter(
      (e) =>
        e.title.toLowerCase().includes(lower) ||
        e.tagline.toLowerCase().includes(lower) ||
        e.organizer.name.toLowerCase().includes(lower) ||
        e.location.city.toLowerCase().includes(lower) ||
        e.location.country.toLowerCase().includes(lower) ||
        e.tags.some((t) => t.toLowerCase().includes(lower)),
    )
  }, [events, query])

  return { query, setQuery, results }
}

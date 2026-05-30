import { useState, useMemo } from 'react'
import type { Event } from '@/types'

export function useFilter(events: Event[]) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    if (!activeCategoryId) return events
    return events.filter((e) => e.categoryId === activeCategoryId)
  }, [events, activeCategoryId])

  return { activeCategoryId, setActiveCategoryId, filtered }
}

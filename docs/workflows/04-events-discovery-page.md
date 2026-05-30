# Workflow 04 — Events Discovery Page

**Goal:** Assemble all components and data from Workflows 01–03 into the finished `EventsPage.tsx`. Implement the custom hooks for search and filtering, build the hero section with a rotating featured event carousel, wire up the category nav, implement grid/list view toggle, and add scroll animations and micro-interactions that give the page its human, alive quality.

**Outcome:** A complete, polished, single-page event discovery experience that works at all screen sizes, handles search and category filtering, and feels like a lovingly made product — not a template.

---

## Page Architecture

```
<PageWrapper>
  ├── <HeroSection>               ← Animated headline + search bar
  ├── <FeaturedCarousel>          ← 3–6 featured events, manual swipe
  ├── <StatsBar>                  ← Quick numbers (events, cities, categories)
  ├── <CategoryNav>               ← Horizontal scrollable chips
  ├── <SectionHeader>             ← "Upcoming Events" + view toggle
  ├── <EventGrid>                 ← Filtered, searchable event cards
  └── <NewsletterBanner>          ← Email capture with warm copy
</PageWrapper>
```

All state lives in `EventsPage.tsx`. All children are purely presentational.

---

## Step 1 — Custom Hooks

### `src/hooks/useFilter.ts`

```ts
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
```

---

### `src/hooks/useSearch.ts`

```ts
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
```

---

## Step 2 — Page Sections

Each section below is built as an inline function inside `EventsPage.tsx` or as its own small file if it exceeds 80 lines. The recommendation is to keep them in the page file for this workflow, since they are not reused elsewhere.

---

### Section A — Hero Section

The hero sets the tone for the entire page. It must feel generous, confident, and warm. The headline animates word by word on mount.

```tsx
// Inside EventsPage.tsx — HeroSection component

const heroWords = ['Discover', 'events', 'that', 'move', 'you.']

function HeroSection({ query, onQueryChange }: { query: string; onQueryChange: (v: string) => void }) {
  return (
    <section className="bg-cloud-dancer pt-20 pb-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated headline */}
        <h1 className="font-display text-5xl md:text-7xl font-bold text-velvet-espresso mb-6 leading-tight text-balance">
          {heroWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
              className={`inline-block mr-[0.25em] ${word === 'move' ? 'text-burnt-sienna italic' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="font-body text-xl text-warm-umber mb-10 max-w-xl mx-auto leading-relaxed"
        >
          From grassroots community nights to global festivals — curated events for every kind of human.
        </motion.p>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <SearchBar value={query} onChange={onQueryChange} />
        </motion.div>

        {/* Floating tags beneath search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex items-center justify-center gap-2 flex-wrap mt-5"
        >
          <span className="text-sm font-body text-soft-sage">Popular:</span>
          {['Music', 'Tech', 'Free', 'Online', 'This Weekend'].map((label) => (
            <button
              key={label}
              className="text-sm font-body text-warm-umber border border-soft-sage/50 px-3 py-1 rounded-chip
                hover:border-jade-green hover:text-jade-green transition-colors duration-150 cursor-pointer"
            >
              {label}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
```

---

### Section B — Featured Carousel

A manually-controlled carousel of featured events. Three visible at wide screens, one on mobile.

```tsx
// FeaturedCarousel — inside EventsPage.tsx

function FeaturedCarousel({ events }: { events: Event[] }) {
  const [active, setActive] = useState(0)

  const prev = () => setActive((i) => (i - 1 + events.length) % events.length)
  const next = () => setActive((i) => (i + 1) % events.length)

  return (
    <section className="px-6 pb-16">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-velvet-espresso">
            Featured Events
          </h2>
          <div className="flex gap-2">
            <button
              onClick={prev}
              aria-label="Previous featured event"
              className="w-9 h-9 rounded-full bg-linen-mist border border-soft-sage text-velvet-espresso
                hover:bg-warm-parchment hover:border-jade-green transition-colors duration-150
                flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next featured event"
              className="w-9 h-9 rounded-full bg-linen-mist border border-soft-sage text-velvet-espresso
                hover:bg-warm-parchment hover:border-jade-green transition-colors duration-150
                flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Main featured card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={events[active].id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <FeaturedEvent event={events[active]} />
          </motion.div>
        </AnimatePresence>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-5" role="tablist" aria-label="Featured event indicators">
          {events.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to featured event ${i + 1}`}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active
                  ? 'w-6 h-2 bg-burnt-sienna'
                  : 'w-2 h-2 bg-soft-sage hover:bg-warm-umber'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
```

---

### Section C — Stats Bar

A horizontal row of animated counters that communicates scale and builds trust.

```tsx
// StatsBar — inline function in EventsPage.tsx

const stats = [
  { label: 'Events Listed', value: '280+' },
  { label: 'Cities', value: '34' },
  { label: 'Categories', value: '15' },
  { label: 'Organisers', value: '120+' },
]

function StatsBar() {
  return (
    <section className="bg-jade-green py-10 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="text-center"
          >
            <p className="font-display text-4xl font-bold text-golden-amber mb-1">{stat.value}</p>
            <p className="font-body text-sm text-soft-sage">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
```

---

### Section D — Newsletter Banner

A warm, human-sounding email capture that doesn't feel like a popup.

```tsx
// NewsletterBanner — inline function in EventsPage.tsx

function NewsletterBanner() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <section className="bg-warm-parchment py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center"
      >
        <span className="font-mono text-xs text-burnt-sienna uppercase tracking-widest mb-4 block">
          Stay in the loop
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-velvet-espresso mb-4 text-balance">
          Events worth knowing about, straight to your inbox.
        </h2>
        <p className="font-body text-base text-warm-umber mb-8 leading-relaxed">
          No spam. No noise. Just curated events hand-picked for people who care about where they spend their time.
        </p>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email address for newsletter"
                className="flex-1 px-5 py-3 text-sm font-body text-velvet-espresso placeholder:text-soft-sage
                  bg-linen-mist border-2 border-soft-sage/50 rounded-button
                  focus:outline-none focus:border-jade-green focus:ring-4 focus:ring-jade-green/10
                  transition-all duration-200"
              />
              <Button type="submit" variant="primary">
                Subscribe
              </Button>
            </motion.form>
          ) : (
            <motion.p
              key="thanks"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-xl text-jade-green"
            >
              You're in. We'll be in touch soon.
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
```

---

## Step 3 — Assemble `EventsPage.tsx`

```tsx
// src/pages/EventsPage.tsx

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid, List, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react'

import { PageWrapper } from '@/components/layout/PageWrapper'
import { FeaturedEvent } from '@/components/events/FeaturedEvent'
import { EventGrid } from '@/components/events/EventGrid'
import { CategoryNav } from '@/components/categories/CategoryNav'
import { SearchBar } from '@/components/search/SearchBar'
import { Button } from '@/components/ui/Button'

import { events, featuredEvents } from '@/data/events'
import { categories } from '@/data/categories'
import { useFilter } from '@/hooks/useFilter'
import { useSearch } from '@/hooks/useSearch'
import type { Event } from '@/types'

// ── Inline section components ───────────────────────────────────
// (HeroSection, FeaturedCarousel, StatsBar, NewsletterBanner)
// are defined above this file in the workflow doc and should be
// added as named functions at the bottom of this file.

export function EventsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Filter by category first, then search within the filtered set
  const { activeCategoryId, setActiveCategoryId, filtered: categoryFiltered } = useFilter(events)
  const { query, setQuery, results } = useSearch(categoryFiltered)

  const displayedEvents = results
  const isFiltering = !!activeCategoryId || !!query

  return (
    <PageWrapper>
      {/* Hero */}
      <HeroSection query={query} onQueryChange={setQuery} />

      {/* Featured Carousel */}
      {!isFiltering && featuredEvents.length > 0 && (
        <FeaturedCarousel events={featuredEvents} />
      )}

      {/* Stats */}
      {!isFiltering && <StatsBar />}

      {/* Main Listings */}
      <section className="px-6 py-14">
        <div className="max-w-7xl mx-auto">
          {/* Category Nav */}
          <div className="mb-8">
            <CategoryNav
              categories={categories}
              activeId={activeCategoryId}
              onSelect={setActiveCategoryId}
            />
          </div>

          {/* Section Header */}
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold text-velvet-espresso">
                {activeCategoryId
                  ? categories.find((c) => c.id === activeCategoryId)?.label + ' Events'
                  : query
                  ? `Results for "${query}"`
                  : 'Upcoming Events'}
              </h2>
              <p className="font-body text-sm text-warm-umber mt-1">
                {displayedEvents.length} event{displayedEvents.length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2 bg-linen-mist rounded-button p-1 border border-soft-sage/40">
              <button
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`p-2 rounded transition-colors duration-150 ${
                  viewMode === 'grid'
                    ? 'bg-jade-green text-linen-mist'
                    : 'text-warm-umber hover:text-velvet-espresso'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`p-2 rounded transition-colors duration-150 ${
                  viewMode === 'list'
                    ? 'bg-jade-green text-linen-mist'
                    : 'text-warm-umber hover:text-velvet-espresso'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>

          {/* Event Grid */}
          <AnimatePresence mode="wait">
            <EventGrid
              key={`${activeCategoryId}-${query}`}
              events={displayedEvents}
              emptyMessage={
                query
                  ? `No events match "${query}". Try searching for a city, organiser, or category.`
                  : 'No events in this category right now. Check back soon.'
              }
            />
          </AnimatePresence>

          {/* Load More (static for now — increment in future) */}
          {displayedEvents.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-center mt-14"
            >
              <Button variant="outline" size="lg">
                Load more events
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterBanner />
    </PageWrapper>
  )
}
```

---

## Step 4 — Page-Level Polish Checklist

These are the micro-details that elevate the page from functional to felt. Apply each before considering the workflow complete.

### Scroll Behaviour
- [ ] Page scrolls smoothly (`scroll-behavior: smooth` is set in globals.css)
- [ ] Navbar becomes visually distinct on scroll — add `shadow-card` class dynamically via a scroll listener
- [ ] Category nav scrolls independently without moving the page

### Navbar Scroll Shadow
```tsx
// Add this to Navbar.tsx
import { useEffect, useState } from 'react'

const [scrolled, setScrolled] = useState(false)
useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 12)
  window.addEventListener('scroll', onScroll, { passive: true })
  return () => window.removeEventListener('scroll', onScroll)
}, [])

// Apply in className:
// scrolled ? 'shadow-card' : ''
```

### Stagger on Category Change
When the user switches category, the EventGrid should re-animate. This is achieved by the `key={activeCategoryId}` passed to `EventGrid`, which forces React to remount it — triggering all the `whileInView` animations to replay.

### Empty State Illustration
When search returns zero results, render a hand-drawn style SVG illustration or emoji composition to make it feel warm rather than cold:

```tsx
// In EventGrid.tsx empty state:
<div className="text-center py-24">
  <div className="text-6xl mb-4" aria-hidden>🔭</div>
  <p className="font-display text-2xl text-velvet-espresso mb-2">Nothing here yet.</p>
  <p className="font-body text-warm-umber text-base max-w-xs mx-auto">{emptyMessage}</p>
</div>
```

### Skeleton Loading (Optional but Recommended)
Add a skeleton card variant so the grid doesn't snap in from nothing on slow connections. A simple version:

```tsx
// EventCardSkeleton.tsx
export function EventCardSkeleton() {
  return (
    <div className="rounded-card bg-linen-mist overflow-hidden animate-pulse">
      <div className="h-48 bg-warm-parchment" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-24 bg-warm-parchment rounded-chip" />
        <div className="h-5 w-3/4 bg-warm-parchment rounded" />
        <div className="h-3 w-1/2 bg-warm-parchment rounded" />
      </div>
    </div>
  )
}
```

### Keyboard Navigation
- [ ] Category chips are focusable and respond to Enter/Space
- [ ] EventCard is focusable (`tabIndex={0}`) and responds to Enter
- [ ] SearchBar clears on Escape key

```tsx
// Add to EventCard motion.article:
onKeyDown={(e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    // Open event detail (no-op for now)
  }
}}
```

### Responsive Behaviour
- [ ] Hero text scales from `text-4xl` on mobile to `text-7xl` on desktop
- [ ] Featured carousel shows full card at all sizes (no cropping)
- [ ] EventGrid: 1 column (mobile) → 2 columns (sm) → 3 columns (lg)
- [ ] CategoryNav hides scrollbar on all browsers (`.scrollbar-hide`)
- [ ] Footer: stacked on mobile, 4-column grid on desktop
- [ ] Navbar collapses to hamburger below `md`

---

## Step 5 — Final Integration Check

Run through this checklist top to bottom in the browser before closing out the workflow.

| Check | Pass? |
|---|---|
| Page loads with warm cream background (`#F3F1ED`) | |
| Playfair Display renders in all headings | |
| Hero headline animates word-by-word on load | |
| Typing in search bar filters event cards in real time | |
| Clearing search restores all events | |
| Clicking a category chip filters to correct events | |
| "All Events" chip clears category filter | |
| Featured carousel arrows cycle through featured events | |
| Carousel dot indicators update correctly | |
| EventCards show correct badges (Free, Featured, Online, Sold Out) | |
| Organiser avatar and name visible on each card | |
| Partner names visible on each card | |
| EventGrid stagger animation plays on category change | |
| Empty state shows when no search results found | |
| Stats bar animates in on scroll | |
| Newsletter form submits and shows thank-you message | |
| Navbar scrolled shadow appears after 12px scroll | |
| Mobile hamburger menu opens and closes | |
| Page is usable with keyboard only (tab + enter) | |
| No console errors in production build (`npm run build`) | |

---

## What Comes Next (Future Workflows)

This is an expandable platform. Workflows beyond this phase will cover:

- **WF-05: Event Detail Page** — full event page with gallery, full description, partner details, and ticket purchase CTA
- **WF-06: Ticketing & Smart Contract Integration** — Newton & Ephy — connecting the frontend to the ticketing contract
- **WF-07: Artist Portfolio Pages** — Steven & Collins — three portfolio layouts for creative professionals
- **WF-08: Organiser Dashboard** — analytics, event management, and partner visibility controls

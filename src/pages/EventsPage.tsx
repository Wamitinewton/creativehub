import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid, List, ChevronLeft, ChevronRight } from 'lucide-react'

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

// ── Hero ─────────────────────────────────────────────────────────

const heroWords = ['Discover', 'events', 'that', 'move', 'you.']

function HeroSection({ query, onQueryChange }: { query: string; onQueryChange: (v: string) => void }) {
  return (
    <section className="bg-cloud-dancer pt-20 pb-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <SearchBar value={query} onChange={onQueryChange} />
        </motion.div>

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

// ── Featured Carousel ─────────────────────────────────────────────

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

// ── Stats Bar ─────────────────────────────────────────────────────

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

// ── Newsletter Banner ─────────────────────────────────────────────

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
              transition={{ duration: 0.3 }}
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

// ── Page ──────────────────────────────────────────────────────────

export function EventsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const { activeCategoryId, setActiveCategoryId, filtered: categoryFiltered } = useFilter(events)
  const { query, setQuery, results } = useSearch(categoryFiltered)

  const displayedEvents = results
  const isFiltering = !!activeCategoryId || !!query

  return (
    <PageWrapper>
      <HeroSection query={query} onQueryChange={setQuery} />

      {!isFiltering && featuredEvents.length > 0 && (
        <FeaturedCarousel events={featuredEvents} />
      )}

      {!isFiltering && <StatsBar />}

      <section className="px-6 py-14">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <CategoryNav
              categories={categories}
              activeId={activeCategoryId}
              onSelect={setActiveCategoryId}
            />
          </div>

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

          {displayedEvents.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="text-center mt-14"
            >
              <Button variant="outline" size="lg">
                Load more events
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      <NewsletterBanner />
    </PageWrapper>
  )
}

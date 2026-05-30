# Workflow 03 — Core UI Components

**Goal:** Build every reusable component the events page needs — primitives (Button, Badge, Input, Tag, Avatar), layout shells (Navbar, Footer, PageWrapper), and domain molecules (EventCard, EventMeta, CategoryChip, SearchBar, PartnerRow, FeaturedEvent). Each component is self-contained, typed, and animated where appropriate.

**Outcome:** A complete component library that can be composed in Workflow 04 to assemble the full page without any new component authoring.

---

## Component Build Order

Build in this sequence — each level depends only on levels above it:

```
Level 0 (Primitives)     → Button, Badge, Tag, Input, Avatar
Level 1 (Layout)         → Navbar, Footer, PageWrapper
Level 2 (Domain Atoms)   → EventMeta, PartnerRow, CategoryChip
Level 3 (Domain Molecules) → EventCard, FeaturedEvent, SearchBar
Level 4 (Grids / Containers) → EventGrid, CategoryNav
```

---

## Level 0 — Primitive UI Components

### `src/components/ui/Button.tsx`

```tsx
import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import type { ReactNode, ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className={clsx(
        'inline-flex items-center justify-center gap-2 font-body font-medium rounded-button',
        'cursor-pointer select-none transition-colors duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burnt-sienna',
        {
          // Sizes
          'text-sm px-3 py-1.5': size === 'sm',
          'text-sm px-5 py-2.5': size === 'md',
          'text-base px-6 py-3': size === 'lg',
          // Variants
          'bg-burnt-sienna text-linen-mist hover:bg-coral-blush': variant === 'primary',
          'bg-jade-green text-linen-mist hover:bg-deep-forest': variant === 'secondary',
          'bg-transparent text-velvet-espresso hover:bg-warm-parchment border border-warm-parchment': variant === 'outline',
          'bg-transparent text-velvet-espresso hover:bg-warm-parchment': variant === 'ghost',
          'w-full': fullWidth,
        },
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}
```

---

### `src/components/ui/Badge.tsx`

```tsx
import { clsx } from 'clsx'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'featured' | 'free' | 'online' | 'sold-out' | 'default'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 text-xs font-body font-medium px-2.5 py-1 rounded-chip',
        {
          'bg-golden-amber text-velvet-espresso': variant === 'featured',
          'bg-jade-green text-linen-mist': variant === 'free',
          'bg-soft-sage text-velvet-espresso': variant === 'online',
          'bg-warm-umber text-linen-mist opacity-70': variant === 'sold-out',
          'bg-warm-parchment text-velvet-espresso': variant === 'default',
        },
        className,
      )}
    >
      {children}
    </span>
  )
}
```

---

### `src/components/ui/Tag.tsx`

```tsx
import { clsx } from 'clsx'

interface TagProps {
  label: string
  onClick?: () => void
  active?: boolean
}

export function Tag({ label, onClick, active = false }: TagProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'text-xs font-body font-medium px-3 py-1 rounded-chip transition-colors duration-150',
        'border cursor-pointer',
        active
          ? 'bg-velvet-espresso text-cloud-dancer border-velvet-espresso'
          : 'bg-transparent text-warm-umber border-soft-sage hover:border-velvet-espresso hover:text-velvet-espresso',
      )}
    >
      #{label}
    </button>
  )
}
```

---

### `src/components/ui/Input.tsx`

```tsx
import { Search } from 'lucide-react'
import { clsx } from 'clsx'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: boolean
  className?: string
}

export function Input({ icon = false, className, ...props }: InputProps) {
  return (
    <div className="relative w-full">
      {icon && (
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-sage pointer-events-none"
        />
      )}
      <input
        className={clsx(
          'w-full font-body text-sm text-velvet-espresso placeholder:text-soft-sage',
          'bg-linen-mist border border-soft-sage rounded-button',
          'transition-colors duration-150',
          'focus:outline-none focus:border-jade-green focus:ring-2 focus:ring-jade-green/20',
          icon ? 'pl-11 pr-4 py-3' : 'px-4 py-3',
          className,
        )}
        {...props}
      />
    </div>
  )
}
```

---

### `src/components/ui/Avatar.tsx`

```tsx
import { clsx } from 'clsx'

interface AvatarProps {
  src: string
  alt: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  verified?: boolean
}

export function Avatar({ src, alt, size = 'sm', verified = false }: AvatarProps) {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  }

  return (
    <div className="relative inline-flex shrink-0">
      <img
        src={src}
        alt={alt}
        className={clsx('rounded-full object-cover ring-2 ring-warm-parchment', sizeMap[size])}
      />
      {verified && (
        <span
          aria-label="Verified organiser"
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-jade-green rounded-full border-2 border-cloud-dancer"
        />
      )}
    </div>
  )
}
```

---

## Level 1 — Layout Components

### `src/components/layout/Navbar.tsx`

```tsx
import { motion } from 'framer-motion'
import { Sparkles, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 bg-jade-green/95 backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <Sparkles size={22} className="text-golden-amber transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-display text-xl font-bold text-linen-mist tracking-tight">
            CreativeHub
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {['Events', 'Artists', 'Dashboard', 'About'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-body font-medium text-soft-sage hover:text-linen-mist transition-colors duration-150"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="text-soft-sage hover:text-linen-mist">
            Sign In
          </Button>
          <Button variant="primary" size="sm">
            Get Tickets
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-linen-mist p-2"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="md:hidden bg-deep-forest px-6 py-4 flex flex-col gap-4"
        >
          {['Events', 'Artists', 'Dashboard', 'About'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-body text-soft-sage hover:text-linen-mist transition-colors"
            >
              {link}
            </a>
          ))}
          <Button variant="primary" size="sm" fullWidth>
            Get Tickets
          </Button>
        </motion.div>
      )}
    </motion.header>
  )
}
```

---

### `src/components/layout/Footer.tsx`

```tsx
import { Sparkles, Twitter, Instagram, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-velvet-espresso text-warm-parchment">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={20} className="text-golden-amber" />
            <span className="font-display text-lg font-bold text-linen-mist">CreativeHub</span>
          </div>
          <p className="text-sm text-soft-sage leading-relaxed max-w-xs">
            Discover events that matter. Curated experiences from organisers who care.
            Built by a community, for the community.
          </p>
          <div className="flex items-center gap-4 mt-6">
            {[Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="text-soft-sage hover:text-golden-amber transition-colors duration-150"
                aria-label="Social link"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {[
          {
            heading: 'Explore',
            links: ['All Events', 'Featured', 'Free Events', 'Online Events'],
          },
          {
            heading: 'Company',
            links: ['About Us', 'Partners', 'Press', 'Contact'],
          },
        ].map((col) => (
          <div key={col.heading}>
            <h4 className="font-body font-semibold text-linen-mist text-sm mb-4">{col.heading}</h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-soft-sage hover:text-linen-mist transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-warm-umber/30 px-6 py-6 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <p className="text-xs text-soft-sage">© 2026 CreativeHub. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" className="text-xs text-soft-sage hover:text-linen-mist transition-colors">Privacy</a>
          <a href="#" className="text-xs text-soft-sage hover:text-linen-mist transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  )
}
```

---

### `src/components/layout/PageWrapper.tsx`

```tsx
import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

interface PageWrapperProps {
  children: ReactNode
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col bg-cloud-dancer">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
```

---

## Level 2 — Domain Atoms

### `src/components/events/EventMeta.tsx`

```tsx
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
```

---

### `src/components/events/PartnerRow.tsx`

```tsx
import type { Partner } from '@/types'
import { clsx } from 'clsx'

interface PartnerRowProps {
  partners: Partner[]
  maxVisible?: number
}

const tierLabel: Record<Partner['tier'], string> = {
  gold: 'Gold',
  silver: 'Silver',
  community: 'Community',
}

export function PartnerRow({ partners, maxVisible = 4 }: PartnerRowProps) {
  const visible = partners.slice(0, maxVisible)
  const overflow = partners.length - maxVisible

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-xs font-body text-soft-sage uppercase tracking-wide">Partners</span>
      {visible.map((partner) => (
        <div
          key={partner.id}
          title={`${partner.name} — ${tierLabel[partner.tier]} partner`}
          className={clsx(
            'h-7 px-2.5 rounded flex items-center justify-center bg-warm-parchment',
            'border',
            {
              'border-golden-amber/50': partner.tier === 'gold',
              'border-soft-sage': partner.tier === 'silver',
              'border-transparent': partner.tier === 'community',
            },
          )}
        >
          <span className="text-xs font-body font-medium text-warm-umber truncate max-w-[80px]">
            {partner.name}
          </span>
        </div>
      ))}
      {overflow > 0 && (
        <span className="text-xs text-soft-sage font-body">+{overflow} more</span>
      )}
    </div>
  )
}
```

---

### `src/components/categories/CategoryChip.tsx`

```tsx
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { clsx } from 'clsx'
import type { Category } from '@/types'

interface CategoryChipProps {
  category: Category
  active?: boolean
  onClick?: () => void
}

export function CategoryChip({ category, active = false, onClick }: CategoryChipProps) {
  const IconComponent = (Icons as Record<string, React.FC<{ size?: number; className?: string }>>)[category.icon] ?? Icons.Tag

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.12 }}
      onClick={onClick}
      className={clsx(
        'flex items-center gap-2 px-4 py-2 rounded-chip text-sm font-body font-medium',
        'whitespace-nowrap transition-colors duration-150 cursor-pointer border',
        active
          ? 'bg-velvet-espresso text-linen-mist border-velvet-espresso'
          : 'bg-linen-mist text-velvet-espresso border-soft-sage hover:border-jade-green hover:bg-warm-parchment',
      )}
      aria-pressed={active}
    >
      <IconComponent size={15} className={active ? 'text-golden-amber' : 'text-jade-green'} />
      {category.label}
    </motion.button>
  )
}
```

---

## Level 3 — Domain Molecules

### `src/components/events/EventCard.tsx`

This is the main card shown in the grid. It must handle hover animation, image loading, and all metadata in a compact, beautiful layout.

```tsx
import { motion } from 'framer-motion'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { EventMeta } from './EventMeta'
import { PartnerRow } from './PartnerRow'
import { Tag } from '@/components/ui/Tag'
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
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden bg-warm-parchment">
        <img
          src={event.coverImage}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-shadow/40 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
          {event.isFeatured && <Badge variant="featured">★ Featured</Badge>}
          {event.isFree && <Badge variant="free">Free</Badge>}
          {event.location.isOnline && <Badge variant="online">Online</Badge>}
          {isSoldOut && <Badge variant="sold-out">Sold Out</Badge>}
        </div>

        {/* Price — bottom right of image */}
        {!event.isFree && !isSoldOut && (
          <div className="absolute bottom-3 right-3">
            <span className="font-mono text-sm font-medium text-linen-mist bg-ink-shadow/60 px-2 py-1 rounded">
              {event.currency} {event.ticketPrice}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col gap-4">
        {/* Organizer row */}
        <div className="flex items-center gap-2">
          <Avatar
            src={event.organizer.avatarUrl}
            alt={event.organizer.name}
            size="xs"
            verified={event.organizer.verified}
          />
          <span className="text-xs font-body text-warm-umber truncate">{event.organizer.name}</span>
        </div>

        {/* Title */}
        <h3 className="font-display font-semibold text-lg text-velvet-espresso leading-snug line-clamp-2 group-hover:text-burnt-sienna transition-colors duration-200">
          {event.title}
        </h3>

        {/* Tagline */}
        <p className="text-sm text-warm-umber leading-relaxed line-clamp-2 font-body">
          {event.tagline}
        </p>

        {/* Meta */}
        <EventMeta event={event} compact />

        {/* Tags */}
        {event.tags.length > 0 && (
          <div className="flex gap-1.5 flex-wrap">
            {event.tags.slice(0, 3).map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        )}

        {/* Partners */}
        {event.partners.length > 0 && (
          <div className="pt-2 border-t border-soft-sage/30">
            <PartnerRow partners={event.partners} maxVisible={3} />
          </div>
        )}
      </div>
    </motion.article>
  )
}
```

---

### `src/components/events/FeaturedEvent.tsx`

The large hero card shown for the top featured event.

```tsx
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
      {/* Full-bleed background image */}
      <img
        src={event.coverImage}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-shadow/90 via-ink-shadow/40 to-transparent" />

      {/* Content */}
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
```

---

### `src/components/search/SearchBar.tsx`

```tsx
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
```

---

## Level 4 — Grids & Containers

### `src/components/events/EventGrid.tsx`

```tsx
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
        className="text-center py-24"
      >
        <p className="font-display text-2xl text-velvet-espresso mb-2">Nothing here yet.</p>
        <p className="font-body text-warm-umber text-base">{emptyMessage}</p>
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
```

---

### `src/components/categories/CategoryNav.tsx`

```tsx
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
        {/* "All" chip */}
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

      {/* Fade edge to indicate scroll */}
      <div className="absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-cloud-dancer to-transparent pointer-events-none" />
    </div>
  )
}
```

---

## Verification Checklist

After building all components, confirm:

- [ ] All components render without TypeScript errors
- [ ] `Button` — all 4 variants render correctly; hover and tap animations trigger
- [ ] `Badge` — all 5 variants render with correct colours
- [ ] `Navbar` — sticky, correct bg colour, mobile menu opens/closes
- [ ] `Footer` — renders with social links and column layout
- [ ] `EventCard` — image loads, badges show conditionally, hover lifts card
- [ ] `FeaturedEvent` — full-bleed image, gradient overlay, organiser avatar visible
- [ ] `SearchBar` — clear button appears on input, result count shows/hides
- [ ] `CategoryNav` — scrolls horizontally, active chip updates correctly
- [ ] `EventGrid` — renders grid, shows empty state when events array is empty
- [ ] All animations respect `prefers-reduced-motion`
- [ ] No raw hex values in JSX — all colours come from Tailwind tokens

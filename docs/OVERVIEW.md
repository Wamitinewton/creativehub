# CreativeHub Events — Project Overview

## What We Are Building

CreativeHub Events is a **curated event discovery platform** — a single, beautifully crafted events listing page where users can explore upcoming events, browse by category, search by keyword, discover event organizers, and see event sponsors and partners.

The page must feel warm, alive, and human. Not corporate. Not sterile. It should feel like it was designed by someone who actually goes to events — with personality baked into the layout, motion, and typography.

---

## Scope for This Phase

| Feature | Included |
|---|---|
| Events listing / browsing | Yes |
| Category filtering | Yes |
| Search (by name, organizer, tags) | Yes |
| Event cards (image, title, date, location, organizer) | Yes |
| Partners / sponsors display per event | Yes |
| Beautiful animations and transitions | Yes |
| Event detail page | **No (future phase)** |
| Authentication / ticketing | **No (future phase)** |
| Real backend / API | **No — dummy data only** |

---

## Team

| Role | Member(s) |
|---|---|
| Documentation | Veronicah |
| Frontend (Dashboard, Portfolios) | Steven, Collins |
| Smart Contract | Vincent, Gift |
| Event Ticketing (60% Canvas) | Newton, Ephy |

---

## Design Language

### Philosophy
The visual identity should feel like **a high-end cultural magazine meets a warm, community-run notice board**. Generous whitespace, deliberate typography choices, earthy warmth — but still modern and polished.

### Color System

We extend the base palette with complementary tones for a richer, more expressive system:

| Token Name | Hex | Role | Usage |
|---|---|---|---|
| `cloud-dancer` | `#F3F1ED` | Primary background | Page bg, large surface areas |
| `warm-parchment` | `#E8DDD0` | Secondary background | Card bg, alternating sections |
| `linen-mist` | `#FAF8F5` | Elevated surface | Modal bg, hover card bg |
| `velvet-espresso` | `#2B1A11` | Primary text | Headlines, body copy |
| `warm-umber` | `#5C3D2E` | Secondary text | Subheadings, metadata |
| `jade-green` | `#5C7A6B` | Structure / nav | Navbar, footer, category chips |
| `soft-sage` | `#8BA89A` | Muted accents | Dividers, placeholders, subtle tags |
| `deep-forest` | `#1E3A2F` | Jade hover state | Nav hover, footer link hover |
| `burnt-sienna` | `#C36241` | Primary CTA | Buttons, featured badges, active states |
| `coral-blush` | `#E8956D` | Sienna hover | Hover variant of CTA elements |
| `golden-amber` | `#D4A853` | Featured / premium | "Featured" badge, star ratings, spotlight ring |
| `ink-shadow` | `#0D0A07` | Deep shadow | Text on rich bg, drop shadows |

**60/30/10 Ratio:**
- 60% Canvas → `cloud-dancer`, `warm-parchment`, `linen-mist`
- 30% Structure → `velvet-espresso`, `warm-umber`, `jade-green`, `deep-forest`
- 10% Spark → `burnt-sienna`, `coral-blush`, `golden-amber`

### Typography

| Purpose | Font | Weight | Notes |
|---|---|---|---|
| Display / Hero | Playfair Display | 700 | Serif — elegance and cultural weight |
| Section headings | Playfair Display | 600 | |
| Body copy | Inter | 400 | Clean, highly legible |
| UI labels / metadata | Inter | 500 | Category tags, dates, organizer names |
| Mono / accent | DM Mono | 400 | Event IDs, ticket counts if shown |

Fonts are loaded via Google Fonts in `index.html`.

### Motion Principles

- Animations must feel **physical** — easing curves should mimic real inertia (ease-out for arrivals, ease-in for exits).
- Stagger children where possible — card grids should animate in with a cascading delay.
- No animation should last longer than **500ms** for interactive feedback; page-level reveals can go to **800ms**.
- Hover states should respond in **≤150ms**.
- Scroll-triggered animations use Framer Motion's `whileInView` — elements should animate once on entry, not repeatedly.
- All motion must respect `prefers-reduced-motion`.

---

## Folder Structure

```
CreativeHubEvents/
├── docs/                          # All project documentation
│   ├── OVERVIEW.md                # This file
│   └── workflows/
│       ├── 01-project-setup.md
│       ├── 02-dummy-data-seeding.md
│       ├── 03-ui-components.md
│       └── 04-events-discovery-page.md
│
├── public/
│   └── images/                    # Static assets (favicon, og images)
│
├── src/
│   ├── assets/                    # Fonts, SVG icons, local images
│   │
│   ├── types/
│   │   └── index.ts               # All shared TypeScript interfaces/types
│   │
│   ├── data/                      # All dummy data lives here
│   │   ├── events.ts
│   │   ├── categories.ts
│   │   ├── organizers.ts
│   │   └── partners.ts
│   │
│   ├── hooks/                     # Custom React hooks
│   │   ├── useSearch.ts           # Search logic
│   │   ├── useFilter.ts           # Category filter logic
│   │   └── useScrollReveal.ts     # Scroll animation helper
│   │
│   ├── components/
│   │   ├── ui/                    # Primitive / reusable UI atoms
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Tag.tsx
│   │   │   └── Avatar.tsx
│   │   │
│   │   ├── layout/                # Page-level structural components
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── PageWrapper.tsx
│   │   │
│   │   ├── events/                # Event-domain components
│   │   │   ├── EventCard.tsx      # Individual event card
│   │   │   ├── EventGrid.tsx      # Responsive grid of EventCards
│   │   │   ├── FeaturedEvent.tsx  # Large hero-style featured event
│   │   │   ├── EventMeta.tsx      # Date, location, organizer strip
│   │   │   └── PartnerRow.tsx     # Sponsor/partner logos for an event
│   │   │
│   │   ├── search/
│   │   │   ├── SearchBar.tsx
│   │   │   └── SearchResults.tsx  # Empty state + result count
│   │   │
│   │   └── categories/
│   │       ├── CategoryNav.tsx    # Horizontal scrollable category bar
│   │       └── CategoryChip.tsx   # Individual category pill
│   │
│   ├── pages/
│   │   └── EventsPage.tsx         # The single page we are building
│   │
│   ├── styles/
│   │   └── globals.css            # Tailwind directives + CSS custom properties
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Architecture

### Pattern: Feature-Collocated Components
Components that belong to a domain (`events/`, `categories/`, `search/`) own their own rendering logic. The page (`EventsPage.tsx`) orchestrates them but does not contain rendering logic itself — it only wires data to components.

### Data Flow
```
data/ (static TS files)
  └──▶ hooks/ (filter, search logic applied here)
          └──▶ pages/EventsPage.tsx (state owner)
                    └──▶ components/ (pure rendering)
```

### State Management
No global state library is needed at this phase. `useState` and `useMemo` inside `EventsPage.tsx` is sufficient. Hooks abstract the logic cleanly.

### Component Rules
- **No business logic inside UI components** (`ui/` folder). They accept props and render.
- **Domain components** (`events/`, `categories/`) may contain display logic (e.g., formatting a date) but not filter or search logic.
- **Hooks** own all derived state computation.

---

## Tools & Libraries

| Library | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | ~6 | Type safety |
| Vite | 8 | Build tool + dev server |
| Tailwind CSS | 4 | Utility-first styling |
| Framer Motion | latest | Animations — page reveals, hovers, stagger |
| Lucide React | latest | Icon set (consistent, minimal) |
| date-fns | latest | Human-readable date formatting |
| clsx | latest | Conditional className composition |

### Why Framer Motion
We need spring-based, interruptible animations with stagger support and scroll-trigger capability. CSS alone cannot deliver this quality. Framer Motion is the industry standard for React animation at this fidelity.

### Why Tailwind CSS v4
v4 uses native CSS cascade layers and drops the config-heavy v3 pattern. Design tokens are defined as CSS custom properties and consumed directly in Tailwind utilities — cleaner integration with our color system.

---

## Rules Every Contributor Must Follow

### TypeScript
1. **No `any`**. If the type is unknown, use `unknown` and narrow it.
2. All component props must be defined as a named interface above the component.
3. Exported types live in `src/types/index.ts` only.

### Components
4. **One component per file.** File name must match the exported component name exactly.
5. Use **named exports** — no default exports (makes refactoring and tree-shaking explicit).
6. Components may not exceed **200 lines**. If they do, extract sub-components.
7. No inline styles. All styling through Tailwind classes or CSS variables.

### Data
8. **All dummy data lives in `src/data/`**. Never hardcode strings, images, or values directly inside components.
9. Dummy images must use `https://picsum.photos` with a fixed seed so they are deterministic across reloads.
10. Organizer names, event names, and locations must feel realistic and culturally diverse — not placeholder text.

### Colors & Design Tokens
11. Never use raw hex values in code. Use Tailwind tokens mapped to CSS variables (defined in `globals.css`).
12. Maintain the 60/30/10 ratio in every new section or component you build.

### Animations
13. Every motion component must include a `transition` prop — never rely on Framer Motion defaults.
14. All stagger animations must use `variants` pattern, not inline `delay` per child.
15. Wrap all Framer Motion page-level reveals in `AnimatePresence` where applicable.

### Naming
16. Component names: `PascalCase`
17. Hook names: `camelCase` prefixed with `use`
18. Data files: `camelCase` noun (`events.ts`, not `eventList.ts`)
19. CSS custom properties: `--token-name` kebab-case
20. TypeScript interfaces: `PascalCase` prefixed with `I` only for service/repository interfaces; plain `PascalCase` for data shapes (e.g., `Event`, `Organizer`).

### Code Quality
21. No commented-out code committed to the repo.
22. Imports must be ordered: React → third-party → internal aliases → relative.
23. No `console.log` in committed code.

---

## Future Expansion Points

This architecture is designed to grow into:
- Event detail pages (route per event, `EventDetailPage.tsx`)
- Ticketing and purchase flow
- Artist portfolio pages
- Dashboard for organizers
- Smart contract integration for NFT tickets

The `data/` layer will be replaced by API calls — hooks are the right boundary for that swap.

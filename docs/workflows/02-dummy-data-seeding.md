# Workflow 02 — Dummy Data Seeding

**Goal:** Populate `src/data/` with rich, realistic, and culturally diverse dummy data for events, categories, organizers, and partners. All images use deterministic Picsum URLs. Data must be typed against the interfaces in `src/types/index.ts`.

**Outcome:** The data layer is complete and importable. Any component can import from `@/data/events`, `@/data/categories`, etc., and get fully typed, realistic records.

---

## Principles for Dummy Data

1. **Realistic, not lorem ipsum.** Event names should sound like real events. Cities should be real. Organizer names should be real human names from diverse cultural backgrounds.
2. **Culturally diverse.** Events should span multiple countries and cultures — not just Western/English-language events.
3. **Consistent image seeds.** All Picsum URLs use a fixed numeric seed so the same image always loads for the same event across reloads. Format: `https://picsum.photos/seed/{seed}/800/500`
4. **Varied data.** Mix free and paid events. Mix in-person and online. Mix featured and standard. Mix different attendance levels.
5. **Dates that make sense.** Most events should be upcoming (after today). A few should be past or ongoing for realism.

---

## File 1 — `src/data/categories.ts`

```ts
import type { Category } from '@/types'

export const categories: Category[] = [
  {
    id: 'technology',
    label: 'Technology',
    icon: 'Cpu',
    color: 'bg-jade-green',
    description: 'Hackathons, product launches, developer conferences, and innovation showcases.',
  },
  {
    id: 'music',
    label: 'Music',
    icon: 'Music',
    color: 'bg-burnt-sienna',
    description: 'Live concerts, music festivals, open-mic nights, and listening sessions.',
  },
  {
    id: 'arts',
    label: 'Arts & Culture',
    icon: 'Palette',
    color: 'bg-golden-amber',
    description: 'Gallery openings, art fairs, cultural exhibitions, and creative showcases.',
  },
  {
    id: 'sports',
    label: 'Sports',
    icon: 'Trophy',
    color: 'bg-deep-forest',
    description: 'Tournaments, marathons, fitness boot camps, and sporting championships.',
  },
  {
    id: 'food',
    label: 'Food & Drink',
    icon: 'UtensilsCrossed',
    color: 'bg-warm-umber',
    description: 'Food festivals, wine tastings, pop-up dinners, and culinary workshops.',
  },
  {
    id: 'business',
    label: 'Business',
    icon: 'Briefcase',
    color: 'bg-velvet-espresso',
    description: 'Networking nights, pitch competitions, workshops, and industry summits.',
  },
  {
    id: 'wellness',
    label: 'Wellness',
    icon: 'Heart',
    color: 'bg-soft-sage',
    description: 'Yoga retreats, meditation workshops, mental health talks, and wellness fairs.',
  },
  {
    id: 'film',
    label: 'Film & Media',
    icon: 'Film',
    color: 'bg-coral-blush',
    description: 'Film screenings, documentary showcases, media panels, and award nights.',
  },
  {
    id: 'fashion',
    label: 'Fashion',
    icon: 'Shirt',
    color: 'bg-golden-amber',
    description: 'Runway shows, pop-up markets, styling workshops, and fashion weeks.',
  },
  {
    id: 'community',
    label: 'Community',
    icon: 'Users',
    color: 'bg-jade-green',
    description: 'Neighbourhood meetups, volunteering days, social impact forums, and local markets.',
  },
  {
    id: 'education',
    label: 'Education',
    icon: 'BookOpen',
    color: 'bg-warm-umber',
    description: 'Masterclasses, skill-building workshops, seminars, and boot camps.',
  },
  {
    id: 'gaming',
    label: 'Gaming',
    icon: 'Gamepad2',
    color: 'bg-deep-forest',
    description: 'Esports tournaments, game jams, gaming expos, and retro gaming nights.',
  },
  {
    id: 'comedy',
    label: 'Comedy',
    icon: 'Laugh',
    color: 'bg-burnt-sienna',
    description: 'Stand-up nights, improv shows, comedy festivals, and roast battles.',
  },
  {
    id: 'environment',
    label: 'Environment',
    icon: 'Leaf',
    color: 'bg-jade-green',
    description: 'Climate talks, sustainability expos, tree-planting drives, and eco markets.',
  },
  {
    id: 'literature',
    label: 'Literature',
    icon: 'BookMarked',
    color: 'bg-warm-umber',
    description: 'Book launches, poetry slams, author talks, and literary festivals.',
  },
]
```

---

## File 2 — `src/data/organizers.ts`

```ts
import type { Organizer } from '@/types'

export const organizers: Organizer[] = [
  {
    id: 'org-001',
    name: 'Amara Osei',
    avatarUrl: 'https://picsum.photos/seed/org001/80/80',
    bio: 'Pan-African creative producer. Founder of Accra Collective, a community-driven events company based across West Africa.',
    verified: true,
    followersCount: 12400,
    socialHandle: '@amaraosei',
  },
  {
    id: 'org-002',
    name: 'Priya Nambiar',
    avatarUrl: 'https://picsum.photos/seed/org002/80/80',
    bio: 'Tech conference curator and startup ecosystem builder. Based in Bangalore, producing events that bridge emerging markets and Silicon Valley.',
    verified: true,
    followersCount: 8900,
    socialHandle: '@priyanambiar',
  },
  {
    id: 'org-003',
    name: 'Tomás Herrera',
    avatarUrl: 'https://picsum.photos/seed/org003/80/80',
    bio: 'Music festival producer with 12 years in the Latin American scene. Co-founder of Ritmo Fest, Bogotá.',
    verified: true,
    followersCount: 22100,
    socialHandle: '@tomasherrera',
  },
  {
    id: 'org-004',
    name: 'Yuki Tanaka',
    avatarUrl: 'https://picsum.photos/seed/org004/80/80',
    bio: 'Design and culture curator. Produces interdisciplinary events connecting art, technology, and philosophy in Tokyo and beyond.',
    verified: false,
    followersCount: 4300,
    socialHandle: '@yukitanaka.design',
  },
  {
    id: 'org-005',
    name: 'Fatima Al-Rashid',
    avatarUrl: 'https://picsum.photos/seed/org005/80/80',
    bio: 'Education activist and masterclass organiser. Based in Dubai, building accessible learning experiences across the MENA region.',
    verified: true,
    followersCount: 6700,
    socialHandle: '@fatimalearns',
  },
  {
    id: 'org-006',
    name: 'Marcus Webb',
    avatarUrl: 'https://picsum.photos/seed/org006/80/80',
    bio: 'Sports event director. Specialises in grassroots athletics and community fitness programmes across sub-Saharan Africa.',
    verified: false,
    followersCount: 3100,
    socialHandle: '@marcuswebb.sport',
  },
  {
    id: 'org-007',
    name: 'Nadia Okafor',
    avatarUrl: 'https://picsum.photos/seed/org007/80/80',
    bio: 'Wellness coach and retreat curator. Creates transformative wellness experiences blending African healing traditions with modern practice.',
    verified: true,
    followersCount: 9800,
    socialHandle: '@nadiawellness',
  },
  {
    id: 'org-008',
    name: 'Chen Wei',
    avatarUrl: 'https://picsum.photos/seed/org008/80/80',
    bio: 'Independent film programmer and festival director. Brings independent Asian cinema to global audiences through curated screenings and panels.',
    verified: true,
    followersCount: 5500,
    socialHandle: '@chenweifilms',
  },
  {
    id: 'org-009',
    name: 'Isabela Fontes',
    avatarUrl: 'https://picsum.photos/seed/org009/80/80',
    bio: 'Fashion week organiser and stylist. Spotlights Brazilian sustainable fashion designers on international stages.',
    verified: false,
    followersCount: 7200,
    socialHandle: '@isabelafontes',
  },
  {
    id: 'org-010',
    name: 'David Otieno',
    avatarUrl: 'https://picsum.photos/seed/org010/80/80',
    bio: 'Community organiser and social entrepreneur. Runs Nairobi Makers — East Africa\'s largest grassroots tech and craft collective.',
    verified: true,
    followersCount: 14300,
    socialHandle: '@davidotieno',
  },
]
```

---

## File 3 — `src/data/partners.ts`

```ts
import type { Partner } from '@/types'

export const allPartners: Partner[] = [
  // Gold tier
  {
    id: 'prt-001',
    name: 'Stellar Labs',
    logoUrl: 'https://picsum.photos/seed/logo001/120/40',
    website: 'https://example.com',
    tier: 'gold',
  },
  {
    id: 'prt-002',
    name: 'Apex Capital',
    logoUrl: 'https://picsum.photos/seed/logo002/120/40',
    website: 'https://example.com',
    tier: 'gold',
  },
  {
    id: 'prt-003',
    name: 'Meridian Ventures',
    logoUrl: 'https://picsum.photos/seed/logo003/120/40',
    tier: 'gold',
  },
  {
    id: 'prt-004',
    name: 'Nomad Creative',
    logoUrl: 'https://picsum.photos/seed/logo004/120/40',
    tier: 'gold',
  },
  // Silver tier
  {
    id: 'prt-005',
    name: 'Groundswell Media',
    logoUrl: 'https://picsum.photos/seed/logo005/120/40',
    tier: 'silver',
  },
  {
    id: 'prt-006',
    name: 'Echo Sound',
    logoUrl: 'https://picsum.photos/seed/logo006/120/40',
    tier: 'silver',
  },
  {
    id: 'prt-007',
    name: 'Prism Digital',
    logoUrl: 'https://picsum.photos/seed/logo007/120/40',
    tier: 'silver',
  },
  {
    id: 'prt-008',
    name: 'SunRift Studio',
    logoUrl: 'https://picsum.photos/seed/logo008/120/40',
    tier: 'silver',
  },
  {
    id: 'prt-009',
    name: 'Volta Energy',
    logoUrl: 'https://picsum.photos/seed/logo009/120/40',
    tier: 'silver',
  },
  // Community tier
  {
    id: 'prt-010',
    name: 'The Good Press',
    logoUrl: 'https://picsum.photos/seed/logo010/120/40',
    tier: 'community',
  },
  {
    id: 'prt-011',
    name: 'Local Lens',
    logoUrl: 'https://picsum.photos/seed/logo011/120/40',
    tier: 'community',
  },
  {
    id: 'prt-012',
    name: 'Makers Co-op',
    logoUrl: 'https://picsum.photos/seed/logo012/120/40',
    tier: 'community',
  },
]
```

---

## File 4 — `src/data/events.ts`

This is the main data file. Include at least 20 events spanning all categories.

```ts
import type { Event } from '@/types'
import { organizers } from './organizers'
import { allPartners } from './partners'

export const events: Event[] = [
  // ── FEATURED ──────────────────────────────────────────────────
  {
    id: 'evt-001',
    title: 'Lagos Tech Summit 2026',
    tagline: 'Where Africa's next billion-dollar ideas take shape.',
    description: 'A three-day convergence of Africa\'s most ambitious founders, engineers, and investors. Expect headline speakers, live pitch battles, hands-on workshops, and unforgettable networking that crosses borders and time zones.',
    coverImage: 'https://picsum.photos/seed/evt001/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt001a/600/400',
      'https://picsum.photos/seed/evt001b/600/400',
      'https://picsum.photos/seed/evt001c/600/400',
    ],
    date: '2026-07-14T09:00:00Z',
    endDate: '2026-07-16T18:00:00Z',
    location: { venue: 'Eko Convention Centre', city: 'Lagos', country: 'Nigeria', address: 'Eko Hotel & Suites, Victoria Island', isOnline: false },
    categoryId: 'technology',
    tags: ['startups', 'AI', 'fintech', 'venture capital', 'africa'],
    organizer: organizers[1],
    partners: [allPartners[0], allPartners[1], allPartners[4], allPartners[9]],
    attendeeCount: 3200,
    capacity: 5000,
    isFeatured: true,
    isFree: false,
    ticketPrice: 85,
    currency: 'USD',
    status: 'upcoming',
  },
  {
    id: 'evt-002',
    title: 'Ritmo Fest Bogotá',
    tagline: 'Three stages. One city. Infinite rhythm.',
    description: 'Latin America\'s most eclectic outdoor music festival returns for its 8th edition. Spanning cumbia, reggaeton, Afrobeats, and experimental electronic, Ritmo Fest is a full-body sonic experience across Bogotá\'s Parque Simón Bolívar.',
    coverImage: 'https://picsum.photos/seed/evt002/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt002a/600/400',
      'https://picsum.photos/seed/evt002b/600/400',
    ],
    date: '2026-08-22T16:00:00Z',
    endDate: '2026-08-24T23:59:00Z',
    location: { venue: 'Parque Simón Bolívar', city: 'Bogotá', country: 'Colombia', address: 'Cra. 48, Bogotá', isOnline: false },
    categoryId: 'music',
    tags: ['festival', 'latin', 'afrobeats', 'electronic', 'outdoor'],
    organizer: organizers[2],
    partners: [allPartners[2], allPartners[5], allPartners[10]],
    attendeeCount: 18000,
    capacity: 25000,
    isFeatured: true,
    isFree: false,
    ticketPrice: 45,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── TECHNOLOGY ─────────────────────────────────────────────────
  {
    id: 'evt-003',
    title: 'Nairobi Makers Hackathon',
    tagline: '48 hours to solve real problems for real people.',
    description: 'East Africa\'s premier community hackathon. Teams of 2–5 compete to build solutions addressing local infrastructure, health, and agricultural challenges. Mentors from top African tech firms on site throughout.',
    coverImage: 'https://picsum.photos/seed/evt003/800/500',
    galleryImages: ['https://picsum.photos/seed/evt003a/600/400'],
    date: '2026-06-07T08:00:00Z',
    endDate: '2026-06-09T12:00:00Z',
    location: { venue: 'iHub Nairobi', city: 'Nairobi', country: 'Kenya', address: 'Senteu Plaza, Galana Rd', isOnline: false },
    categoryId: 'technology',
    tags: ['hackathon', 'open source', 'community', 'east africa'],
    organizer: organizers[9],
    partners: [allPartners[6], allPartners[11]],
    attendeeCount: 340,
    capacity: 400,
    isFeatured: false,
    isFree: true,
    status: 'upcoming',
  },
  {
    id: 'evt-004',
    title: 'Bangalore AI & Ethics Forum',
    tagline: 'Building AI that works for everyone.',
    description: 'A critical one-day forum examining the human impact of AI deployment in developing economies. Panels on algorithmic bias, data sovereignty, and responsible product design — with speakers from policy, academia, and industry.',
    coverImage: 'https://picsum.photos/seed/evt004/800/500',
    galleryImages: ['https://picsum.photos/seed/evt004a/600/400'],
    date: '2026-06-19T10:00:00Z',
    location: { venue: 'NIMHANS Convention Centre', city: 'Bengaluru', country: 'India', address: 'Hosur Road, Lakkasandra', isOnline: false },
    categoryId: 'technology',
    tags: ['AI', 'ethics', 'policy', 'responsible tech'],
    organizer: organizers[1],
    partners: [allPartners[0], allPartners[7]],
    attendeeCount: 620,
    capacity: 800,
    isFeatured: false,
    isFree: false,
    ticketPrice: 20,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── ARTS & CULTURE ──────────────────────────────────────────────
  {
    id: 'evt-005',
    title: 'Accra Art Week',
    tagline: 'A city that breathes art.',
    description: 'Five days of gallery openings, public installations, artist talks, and live mural painting across Accra\'s creative districts. Over 80 artists from across the continent converge for West Africa\'s biggest visual arts celebration.',
    coverImage: 'https://picsum.photos/seed/evt005/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt005a/600/400',
      'https://picsum.photos/seed/evt005b/600/400',
    ],
    date: '2026-09-10T11:00:00Z',
    endDate: '2026-09-14T21:00:00Z',
    location: { venue: 'Various Venues', city: 'Accra', country: 'Ghana', address: 'Osu, Labadi, Jamestown districts', isOnline: false },
    categoryId: 'arts',
    tags: ['contemporary art', 'africa', 'gallery', 'sculpture', 'painting'],
    organizer: organizers[0],
    partners: [allPartners[3], allPartners[9], allPartners[10]],
    attendeeCount: 5400,
    capacity: 10000,
    isFeatured: true,
    isFree: true,
    status: 'upcoming',
  },
  {
    id: 'evt-006',
    title: 'Tokyo Interdisciplinary Arts Lab',
    tagline: 'Where code meets canvas.',
    description: 'An immersive 3-day event exploring the intersection of generative art, robotics, and traditional Japanese craft. Featuring live installations, collaborative workshops, and a group exhibition.',
    coverImage: 'https://picsum.photos/seed/evt006/800/500',
    galleryImages: ['https://picsum.photos/seed/evt006a/600/400'],
    date: '2026-07-03T12:00:00Z',
    endDate: '2026-07-05T20:00:00Z',
    location: { venue: '3331 Arts Chiyoda', city: 'Tokyo', country: 'Japan', address: '6-11-14 Sotokanda, Chiyoda', isOnline: false },
    categoryId: 'arts',
    tags: ['generative art', 'robotics', 'craft', 'interdisciplinary'],
    organizer: organizers[3],
    partners: [allPartners[4], allPartners[8]],
    attendeeCount: 890,
    capacity: 1200,
    isFeatured: false,
    isFree: false,
    ticketPrice: 35,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── MUSIC ───────────────────────────────────────────────────────
  {
    id: 'evt-007',
    title: 'Kampala Jazz Nights',
    tagline: 'Under the stars, above the city.',
    description: 'A rooftop jazz series celebrating Uganda\'s vibrant music heritage fused with contemporary Afrojazz and experimental sounds. Intimate crowd, world-class talent.',
    coverImage: 'https://picsum.photos/seed/evt007/800/500',
    galleryImages: ['https://picsum.photos/seed/evt007a/600/400'],
    date: '2026-06-13T19:30:00Z',
    location: { venue: 'Skyz Hotel Rooftop', city: 'Kampala', country: 'Uganda', address: 'Naguru Hill', isOnline: false },
    categoryId: 'music',
    tags: ['jazz', 'afrojazz', 'rooftop', 'live music'],
    organizer: organizers[0],
    partners: [allPartners[5], allPartners[11]],
    attendeeCount: 220,
    capacity: 300,
    isFeatured: false,
    isFree: false,
    ticketPrice: 15,
    currency: 'USD',
    status: 'upcoming',
  },
  {
    id: 'evt-008',
    title: 'Global Open Mic — Virtual Edition',
    tagline: 'Your voice. Your stage. Anywhere.',
    description: 'An online open mic event bringing together emerging musicians from 40+ countries. Performances are broadcast live, and the audience votes for their favourite act in real time.',
    coverImage: 'https://picsum.photos/seed/evt008/800/500',
    galleryImages: [],
    date: '2026-06-28T17:00:00Z',
    location: { venue: 'Online', city: 'Global', country: 'Worldwide', address: 'Stream link provided on registration', isOnline: true },
    categoryId: 'music',
    tags: ['open mic', 'virtual', 'emerging artists', 'global'],
    organizer: organizers[2],
    partners: [allPartners[6]],
    attendeeCount: 4100,
    capacity: 20000,
    isFeatured: false,
    isFree: true,
    status: 'upcoming',
  },

  // ── SPORTS ──────────────────────────────────────────────────────
  {
    id: 'evt-009',
    title: 'East Africa Marathon Classic',
    tagline: 'Run the land that shaped the world\'s greatest runners.',
    description: 'A 42km marathon through Nairobi\'s most iconic routes — from the National Park boundary, through Karen, and finishing at Uhuru Park. Open to professional and amateur runners from across the continent.',
    coverImage: 'https://picsum.photos/seed/evt009/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt009a/600/400',
      'https://picsum.photos/seed/evt009b/600/400',
    ],
    date: '2026-10-04T06:00:00Z',
    location: { venue: 'Uhuru Park', city: 'Nairobi', country: 'Kenya', address: 'Uhuru Highway & Kenyatta Ave', isOnline: false },
    categoryId: 'sports',
    tags: ['marathon', 'running', 'athletics', 'community'],
    organizer: organizers[5],
    partners: [allPartners[0], allPartners[3], allPartners[8]],
    attendeeCount: 5800,
    capacity: 8000,
    isFeatured: false,
    isFree: false,
    ticketPrice: 30,
    currency: 'USD',
    status: 'upcoming',
  },
  {
    id: 'evt-010',
    title: 'Nairobi Street Basketball 3x3',
    tagline: 'Half court. Full heart.',
    description: 'An urban 3x3 basketball tournament across multiple outdoor courts in Nairobi. Open to teams of all skill levels. Community DJs, food vendors, and a dunk contest headline the day.',
    coverImage: 'https://picsum.photos/seed/evt010/800/500',
    galleryImages: ['https://picsum.photos/seed/evt010a/600/400'],
    date: '2026-07-25T10:00:00Z',
    location: { venue: 'Jeevanjee Gardens', city: 'Nairobi', country: 'Kenya', address: 'Banda Street, City Centre', isOnline: false },
    categoryId: 'sports',
    tags: ['basketball', 'street sport', 'community', '3x3'],
    organizer: organizers[9],
    partners: [allPartners[10], allPartners[11]],
    attendeeCount: 800,
    capacity: 1000,
    isFeatured: false,
    isFree: true,
    status: 'upcoming',
  },

  // ── FOOD & DRINK ────────────────────────────────────────────────
  {
    id: 'evt-011',
    title: 'Cape Town Night Market',
    tagline: 'A hundred flavours, one night.',
    description: 'Cape Town\'s beloved night market returns to the V&A Waterfront for its summer season. 60+ food stalls, 15 craft breweries, live music across two stages, and artisan market vendors under the stars.',
    coverImage: 'https://picsum.photos/seed/evt011/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt011a/600/400',
      'https://picsum.photos/seed/evt011b/600/400',
    ],
    date: '2026-12-05T16:00:00Z',
    endDate: '2026-12-05T23:00:00Z',
    location: { venue: 'V&A Waterfront', city: 'Cape Town', country: 'South Africa', address: 'Dock Road, Victoria & Alfred Waterfront', isOnline: false },
    categoryId: 'food',
    tags: ['food market', 'craft beer', 'street food', 'live music'],
    organizer: organizers[5],
    partners: [allPartners[2], allPartners[9]],
    attendeeCount: 6500,
    capacity: 8000,
    isFeatured: false,
    isFree: true,
    status: 'upcoming',
  },
  {
    id: 'evt-012',
    title: 'Spice Route — A Middle Eastern Food Journey',
    tagline: 'Follow the flavour.',
    description: 'A curated multi-course dining experience celebrating the culinary traditions of the Levant, Persia, and North Africa. Hosted across three restaurants in Dubai\'s Al Fahidi neighbourhood, each course paired with regional music and storytelling.',
    coverImage: 'https://picsum.photos/seed/evt012/800/500',
    galleryImages: ['https://picsum.photos/seed/evt012a/600/400'],
    date: '2026-06-20T19:00:00Z',
    location: { venue: 'Al Fahidi Historical District', city: 'Dubai', country: 'UAE', address: 'Al Fahidi, Bur Dubai', isOnline: false },
    categoryId: 'food',
    tags: ['dining', 'middle eastern', 'cultural experience', 'premium'],
    organizer: organizers[4],
    partners: [allPartners[1], allPartners[7]],
    attendeeCount: 90,
    capacity: 120,
    isFeatured: false,
    isFree: false,
    ticketPrice: 120,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── WELLNESS ────────────────────────────────────────────────────
  {
    id: 'evt-013',
    title: 'Healing Arts Retreat — Zanzibar',
    tagline: 'Come back to yourself.',
    description: 'A 4-day immersive wellness retreat on the shores of Zanzibar. Daily yoga, guided meditation, sound healing, herbal medicine workshops, and deep one-on-one coaching sessions. Limited to 30 participants for an intimate experience.',
    coverImage: 'https://picsum.photos/seed/evt013/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt013a/600/400',
      'https://picsum.photos/seed/evt013b/600/400',
    ],
    date: '2026-08-06T14:00:00Z',
    endDate: '2026-08-09T12:00:00Z',
    location: { venue: 'Matemwe Beach Village', city: 'Zanzibar', country: 'Tanzania', address: 'Matemwe, North East Zanzibar', isOnline: false },
    categoryId: 'wellness',
    tags: ['retreat', 'yoga', 'healing', 'meditation', 'africa'],
    organizer: organizers[6],
    partners: [allPartners[11]],
    attendeeCount: 28,
    capacity: 30,
    isFeatured: true,
    isFree: false,
    ticketPrice: 950,
    currency: 'USD',
    status: 'upcoming',
  },
  {
    id: 'evt-014',
    title: 'Urban Wellness Week — Online',
    tagline: 'A week for your mind. At your desk.',
    description: 'Seven days of live-streamed wellness sessions designed for busy urban professionals. Morning yoga, lunchtime mindfulness, evening breathwork, and expert-led talks on sleep, nutrition, and digital detox.',
    coverImage: 'https://picsum.photos/seed/evt014/800/500',
    galleryImages: [],
    date: '2026-06-16T07:00:00Z',
    endDate: '2026-06-22T21:00:00Z',
    location: { venue: 'Online', city: 'Global', country: 'Worldwide', address: 'Link shared on registration', isOnline: true },
    categoryId: 'wellness',
    tags: ['online', 'mental health', 'yoga', 'professionals'],
    organizer: organizers[6],
    partners: [allPartners[4], allPartners[8]],
    attendeeCount: 2400,
    capacity: 10000,
    isFeatured: false,
    isFree: false,
    ticketPrice: 12,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── EDUCATION ───────────────────────────────────────────────────
  {
    id: 'evt-015',
    title: 'Women in Finance Masterclass — Dubai',
    tagline: 'Your capital. Your rules.',
    description: 'A full-day masterclass for women building careers in finance, investment, and fintech. Practical workshops on investment fundamentals, pitch readiness, and personal financial freedom — led by practitioners, not professors.',
    coverImage: 'https://picsum.photos/seed/evt015/800/500',
    galleryImages: ['https://picsum.photos/seed/evt015a/600/400'],
    date: '2026-09-05T09:00:00Z',
    location: { venue: 'Dubai International Financial Centre', city: 'Dubai', country: 'UAE', address: 'Gate Village, DIFC', isOnline: false },
    categoryId: 'education',
    tags: ['finance', 'women', 'investment', 'masterclass'],
    organizer: organizers[4],
    partners: [allPartners[1], allPartners[2]],
    attendeeCount: 180,
    capacity: 200,
    isFeatured: false,
    isFree: false,
    ticketPrice: 60,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── FILM & MEDIA ────────────────────────────────────────────────
  {
    id: 'evt-016',
    title: 'Reel Asia Film Festival',
    tagline: 'Stories that cross every border.',
    description: 'A curated screening programme showcasing 40 independent films from across Asia — from debut shorts to feature documentaries. Panel discussions with directors, a screenplay competition, and a closing night gala.',
    coverImage: 'https://picsum.photos/seed/evt016/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt016a/600/400',
      'https://picsum.photos/seed/evt016b/600/400',
    ],
    date: '2026-11-12T10:00:00Z',
    endDate: '2026-11-16T22:00:00Z',
    location: { venue: 'Golden Village VivoCity', city: 'Singapore', country: 'Singapore', address: '1 HarbourFront Walk', isOnline: false },
    categoryId: 'film',
    tags: ['film', 'independent', 'asia', 'documentary', 'festival'],
    organizer: organizers[7],
    partners: [allPartners[0], allPartners[5], allPartners[9]],
    attendeeCount: 3100,
    capacity: 5000,
    isFeatured: true,
    isFree: false,
    ticketPrice: 18,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── BUSINESS ────────────────────────────────────────────────────
  {
    id: 'evt-017',
    title: 'Startup Pitch Africa — Lagos Edition',
    tagline: 'Pitch. Prove. Fund.',
    description: 'Africa\'s most competitive pitch night. 12 selected startups pitch to a live panel of investors for a combined prize pool of $250,000 in equity-free funding and mentorship. Open viewing for the public.',
    coverImage: 'https://picsum.photos/seed/evt017/800/500',
    galleryImages: ['https://picsum.photos/seed/evt017a/600/400'],
    date: '2026-07-18T17:00:00Z',
    location: { venue: 'Co-Creation Hub Nigeria', city: 'Lagos', country: 'Nigeria', address: '294 Herbert Macaulay Way, Yaba', isOnline: false },
    categoryId: 'business',
    tags: ['startups', 'pitch', 'investors', 'funding', 'africa'],
    organizer: organizers[0],
    partners: [allPartners[1], allPartners[3], allPartners[6]],
    attendeeCount: 450,
    capacity: 500,
    isFeatured: false,
    isFree: false,
    ticketPrice: 10,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── FASHION ─────────────────────────────────────────────────────
  {
    id: 'evt-018',
    title: 'São Paulo Sustainable Fashion Runway',
    tagline: 'Style that costs the earth nothing.',
    description: 'A runway show spotlighting 20 Brazilian designers committed to sustainable and ethical fashion. Live music, panel discussions on the circular fashion economy, and a pop-up market featuring designers\' collections.',
    coverImage: 'https://picsum.photos/seed/evt018/800/500',
    galleryImages: ['https://picsum.photos/seed/evt018a/600/400'],
    date: '2026-10-17T15:00:00Z',
    location: { venue: 'Museu de Arte Moderna', city: 'São Paulo', country: 'Brazil', address: 'Parque Ibirapuera, Gate 3', isOnline: false },
    categoryId: 'fashion',
    tags: ['sustainable', 'fashion', 'runway', 'eco', 'brazil'],
    organizer: organizers[8],
    partners: [allPartners[2], allPartners[7], allPartners[10]],
    attendeeCount: 1200,
    capacity: 1500,
    isFeatured: false,
    isFree: false,
    ticketPrice: 25,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── COMEDY ──────────────────────────────────────────────────────
  {
    id: 'evt-019',
    title: 'The Continental Comedy Night',
    tagline: 'Because we all need to laugh more.',
    description: 'An evening of stand-up featuring six comedians from six different African countries. Raw, unfiltered, and brilliantly funny — performed in a cosy venue with cocktails flowing and no opening acts that overstay their welcome.',
    coverImage: 'https://picsum.photos/seed/evt019/800/500',
    galleryImages: [],
    date: '2026-06-21T20:00:00Z',
    location: { venue: 'The Black Box Theatre', city: 'Kigali', country: 'Rwanda', address: 'KG 7 Ave, Kimihurura', isOnline: false },
    categoryId: 'comedy',
    tags: ['stand-up', 'africa', 'comedy', 'live'],
    organizer: organizers[5],
    partners: [allPartners[11]],
    attendeeCount: 160,
    capacity: 200,
    isFeatured: false,
    isFree: false,
    ticketPrice: 20,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── COMMUNITY ────────────────────────────────────────────────────
  {
    id: 'evt-020',
    title: 'Nairobi Green Sunday — City-Wide Tree Planting',
    tagline: 'Plant today. Shade tomorrow.',
    description: 'A community-led tree planting initiative across 12 Nairobi neighbourhoods. All equipment provided. Families, schools, and corporates are all welcome. The goal: 50,000 trees in one day.',
    coverImage: 'https://picsum.photos/seed/evt020/800/500',
    galleryImages: ['https://picsum.photos/seed/evt020a/600/400'],
    date: '2026-06-08T07:00:00Z',
    endDate: '2026-06-08T15:00:00Z',
    location: { venue: 'Multiple Locations', city: 'Nairobi', country: 'Kenya', address: 'Various — check registration for your nearest site', isOnline: false },
    categoryId: 'community',
    tags: ['volunteering', 'environment', 'community', 'nairobi'],
    organizer: organizers[9],
    partners: [allPartners[9], allPartners[10], allPartners[11]],
    attendeeCount: 7200,
    capacity: 15000,
    isFeatured: false,
    isFree: true,
    status: 'upcoming',
  },

  // ── GAMING ──────────────────────────────────────────────────────
  {
    id: 'evt-021',
    title: 'AfriCon Gaming Expo 2026',
    tagline: 'The continent's biggest celebration of play.',
    description: 'Africa\'s first dedicated gaming expo — three floors of exhibitions, an esports tournament with a $30k prize pool, indie developer showcases, retro gaming zones, and panels on the future of African game development.',
    coverImage: 'https://picsum.photos/seed/evt021/800/500',
    galleryImages: [
      'https://picsum.photos/seed/evt021a/600/400',
      'https://picsum.photos/seed/evt021b/600/400',
    ],
    date: '2026-09-26T10:00:00Z',
    endDate: '2026-09-28T20:00:00Z',
    location: { venue: 'Sandton Convention Centre', city: 'Johannesburg', country: 'South Africa', address: ' 161 Maude St, Sandown, Sandton', isOnline: false },
    categoryId: 'gaming',
    tags: ['gaming', 'esports', 'expo', 'africa', 'indie games'],
    organizer: organizers[9],
    partners: [allPartners[0], allPartners[2], allPartners[6]],
    attendeeCount: 8900,
    capacity: 12000,
    isFeatured: true,
    isFree: false,
    ticketPrice: 22,
    currency: 'USD',
    status: 'upcoming',
  },

  // ── LITERATURE ───────────────────────────────────────────────────
  {
    id: 'evt-022',
    title: 'Ink & Soil Poetry Festival',
    tagline: 'Words grown from real ground.',
    description: 'A two-day poetry festival celebrating African and diaspora voices. Featuring slam performances, editorial workshops, book markets, and an evening candlelit reading under open skies in the gardens of the Alliance Française.',
    coverImage: 'https://picsum.photos/seed/evt022/800/500',
    galleryImages: ['https://picsum.photos/seed/evt022a/600/400'],
    date: '2026-08-15T11:00:00Z',
    endDate: '2026-08-16T22:00:00Z',
    location: { venue: 'Alliance Française d\'Abidjan', city: 'Abidjan', country: 'Côte d\'Ivoire', address: '01 Rue du Docteur Crozet, Plateau', isOnline: false },
    categoryId: 'literature',
    tags: ['poetry', 'literature', 'africa', 'diaspora', 'slam'],
    organizer: organizers[4],
    partners: [allPartners[9], allPartners[10]],
    attendeeCount: 410,
    capacity: 600,
    isFeatured: false,
    isFree: false,
    ticketPrice: 8,
    currency: 'USD',
    status: 'upcoming',
  },
]

export const featuredEvents = events.filter((e) => e.isFeatured)
export const freeEvents = events.filter((e) => e.isFree)
export const upcomingEvents = events.filter((e) => e.status === 'upcoming')
```

---

## Verification Checklist

- [ ] `src/data/categories.ts` — 15 categories, all fields present
- [ ] `src/data/organizers.ts` — 10 organizers, diverse names and regions
- [ ] `src/data/partners.ts` — 12 partners across 3 tiers
- [ ] `src/data/events.ts` — 22 events, spanning all 15 categories
- [ ] Every event has at least one partner
- [ ] Every event image URL resolves in a browser
- [ ] Featured events total = 6 (evt-001, evt-002, evt-005, evt-013, evt-016, evt-021)
- [ ] Mix of free and paid events present
- [ ] Mix of online and in-person events present
- [ ] TypeScript compiles with no errors (`npm run build`)

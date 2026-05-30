# Workflow 01 — Project Setup & Foundation

**Goal:** Install all required dependencies, configure Tailwind CSS v4 with the design token system, set up Google Fonts, configure path aliases, and establish the base file structure so every subsequent workflow builds on a consistent foundation.

**Outcome:** Running `npm run dev` shows a styled blank canvas — correct background color, correct fonts loaded, correct CSS variables available — with no errors.

---

## Step 1 — Install Dependencies

Run the following from the project root:

```bash
npm install framer-motion lucide-react date-fns clsx
npm install -D tailwindcss @tailwindcss/vite
```

**What each package does:**
- `framer-motion` — all animations (reveals, hovers, stagger, transitions)
- `lucide-react` — icon set used throughout the UI
- `date-fns` — formats event dates into human-readable strings
- `clsx` — composes conditional Tailwind class strings cleanly
- `tailwindcss` + `@tailwindcss/vite` — Tailwind CSS v4 with Vite plugin

---

## Step 2 — Configure Vite

Update `vite.config.ts` to add the Tailwind plugin and the `@` path alias:

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
})
```

Update `tsconfig.app.json` to recognise the alias:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

---

## Step 3 — Configure Tailwind v4 with Design Tokens

In Tailwind v4, configuration is done via a CSS file, not `tailwind.config.js`. Create `src/styles/globals.css`:

```css
@import "tailwindcss";

/* ── Design Tokens ─────────────────────────────────────────── */
@theme {
  /* Canvas (60%) */
  --color-cloud-dancer: #F3F1ED;
  --color-warm-parchment: #E8DDD0;
  --color-linen-mist: #FAF8F5;

  /* Structure (30%) */
  --color-velvet-espresso: #2B1A11;
  --color-warm-umber: #5C3D2E;
  --color-jade-green: #5C7A6B;
  --color-soft-sage: #8BA89A;
  --color-deep-forest: #1E3A2F;

  /* Spark (10%) */
  --color-burnt-sienna: #C36241;
  --color-coral-blush: #E8956D;
  --color-golden-amber: #D4A853;
  --color-ink-shadow: #0D0A07;

  /* Typography */
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'DM Mono', monospace;

  /* Spacing scale extensions */
  --spacing-18: 4.5rem;
  --spacing-22: 5.5rem;
  --spacing-88: 22rem;
  --spacing-112: 28rem;

  /* Border radius */
  --radius-card: 1rem;
  --radius-chip: 9999px;
  --radius-button: 0.5rem;

  /* Shadows */
  --shadow-card: 0 4px 24px 0 rgba(43, 26, 17, 0.08);
  --shadow-card-hover: 0 12px 40px 0 rgba(43, 26, 17, 0.16);
  --shadow-feature: 0 24px 64px 0 rgba(43, 26, 17, 0.2);
}

/* ── Base Styles ────────────────────────────────────────────── */
@layer base {
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    background-color: var(--color-cloud-dancer);
    color: var(--color-velvet-espresso);
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.6;
    margin: 0;
  }

  h1, h2, h3, h4, h5 {
    font-family: var(--font-display);
    line-height: 1.2;
    color: var(--color-velvet-espresso);
  }

  /* Reduced motion — all transitions collapse */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
}

/* ── Utility Overrides ──────────────────────────────────────── */
@layer utilities {
  .text-balance {
    text-wrap: balance;
  }

  .scrollbar-hide {
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
}
```

---

## Step 4 — Load Google Fonts

Update `index.html` to load the three typefaces:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="CreativeHub Events — Discover what's happening near you" />

    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap"
      rel="stylesheet"
    />

    <title>CreativeHub Events</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## Step 5 — Wire Styles into main.tsx

```tsx
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/globals.css'
import App from '@/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

---

## Step 6 — Create the Base Folder Structure

Run from the project root:

```bash
mkdir -p src/types
mkdir -p src/data
mkdir -p src/hooks
mkdir -p src/components/ui
mkdir -p src/components/layout
mkdir -p src/components/events
mkdir -p src/components/search
mkdir -p src/components/categories
mkdir -p src/pages
mkdir -p src/styles
```

---

## Step 7 — Create the Types File

Create `src/types/index.ts` with the full data shape for the project:

```ts
// src/types/index.ts

export interface Organizer {
  id: string;
  name: string;
  avatarUrl: string;
  bio: string;
  verified: boolean;
  followersCount: number;
  socialHandle?: string;
}

export interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  website?: string;
  tier: 'gold' | 'silver' | 'community';
}

export interface Category {
  id: string;
  label: string;
  icon: string;       // Lucide icon name
  color: string;      // Tailwind bg class for the chip accent dot
  description: string;
}

export interface EventLocation {
  venue: string;
  city: string;
  country: string;
  address: string;
  isOnline: boolean;
}

export interface Event {
  id: string;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  date: string;               // ISO 8601
  endDate?: string;
  location: EventLocation;
  categoryId: string;
  tags: string[];
  organizer: Organizer;
  partners: Partner[];
  attendeeCount: number;
  capacity: number;
  isFeatured: boolean;
  isFree: boolean;
  ticketPrice?: number;
  currency?: string;
  status: 'upcoming' | 'ongoing' | 'past' | 'cancelled';
}
```

---

## Step 8 — Stub App.tsx

Replace the default `App.tsx` with a minimal stub to confirm setup works:

```tsx
// src/App.tsx
import { EventsPage } from '@/pages/EventsPage'

export default function App() {
  return <EventsPage />
}
```

Create a temporary `EventsPage.tsx` stub:

```tsx
// src/pages/EventsPage.tsx
export function EventsPage() {
  return (
    <main className="min-h-screen bg-cloud-dancer flex items-center justify-center">
      <p className="font-display text-3xl text-velvet-espresso">
        CreativeHub Events — setup complete.
      </p>
    </main>
  )
}
```

---

## Verification Checklist

After completing all steps, confirm:

- [ ] `npm run dev` starts without errors
- [ ] Background colour matches `#F3F1ED` (Cloud Dancer)
- [ ] Text renders in Playfair Display font
- [ ] No TypeScript compilation errors (`npm run build` passes)
- [ ] The `@/` import alias resolves correctly in IDE and build
- [ ] `prefers-reduced-motion` CSS is present in computed styles

---

## Common Issues

| Issue | Fix |
|---|---|
| `Cannot find module '@/...'` | Ensure both `vite.config.ts` alias and `tsconfig.app.json` paths are updated |
| Fonts not loading | Check Google Fonts `<link>` tags are in `<head>` before the script tag |
| Tailwind classes not applying | Confirm `@import "tailwindcss"` is the first line in `globals.css` and the Vite plugin is registered |
| `@theme` block not recognised | Requires `tailwindcss` v4 — verify with `npx tailwindcss --version` |

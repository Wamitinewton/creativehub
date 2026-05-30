---
name: project-setup
description: Workflow 01 completed — project foundation, design tokens, folder structure, and TypeScript types are in place
metadata:
  type: project
---

Workflow 01 (Project Setup) is complete and the build passes clean.

**What was done:**
- Installed: framer-motion, lucide-react, date-fns, clsx, tailwindcss, @tailwindcss/vite
- `vite.config.ts` updated with @tailwindcss/vite plugin and `@` path alias
- `tsconfig.app.json` updated with `baseUrl`, `paths`, and `ignoreDeprecations: "6.0"` (required for TS 6 compatibility)
- `src/styles/globals.css` created with all 12 design tokens, typography variables, spacing, radius, shadow, and base + utility layers
- `index.html` updated with Google Fonts (Playfair Display, Inter, DM Mono) and correct meta description
- `src/main.tsx` wired to `@/styles/globals.css`
- Full folder structure created: types/, data/, hooks/, components/{ui,layout,events,search,categories}/, pages/, styles/
- `src/types/index.ts` created with full data shapes: Organizer, Partner, Category, EventLocation, Event
- `src/pages/EventsPage.tsx` stub created (setup confirmation screen)
- `src/App.tsx` replaced with clean stub routing to EventsPage

**Next step:** Workflow 02 — dummy data seeding (events.ts, categories.ts, organizers.ts, partners.ts)

**Why:** `ignoreDeprecations: "6.0"` is needed because TypeScript 6 deprecated `baseUrl` standalone; the @/* path alias still requires it.
**How to apply:** Always include this flag when using path aliases in new TS 6 projects.

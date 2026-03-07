# Tailwind Colors - Design System Dashboard

## Overview
A design system dashboard inspired by Coolors.co's Tailwind page. Serves as a single source of truth CSS control center for a SaaS application. Users can input a hex color and see it applied across 17+ real-world UI component previews. Designed to be extracted into a Turborepo monorepo as `packages/palette`.

## Architecture
- **Frontend**: React 18 + TypeScript with Vite, Tailwind CSS v3.4, shadcn/ui components
- **Backend**: Express.js (minimal - primarily frontend-focused app)
- **Routing**: wouter (Vite dev environment), ready for Next.js App Router
- **Charts**: recharts
- **State**: React hooks (localStorage persistence, Supabase-ready)
- **Styling**: All CSS custom properties (no hardcoded Tailwind color classes in palette module)

## Reactive Shade System
When the user changes the primary color, `generateTailwindShades(baseColor)` runs in `palette-page.tsx`'s `useEffect` and injects `--palette-50` through `--palette-950` as CSS variables on `:root`. All 11 shade stops update reactively on every color change.

### Semantic Color Tokens
Defined in `tokens.css` for all 4 theme scopes (`:root`, `.dark`, `.palette-preview-light`, `.palette-preview-dark`):

| Token | Light (`:root`) | Dark (`.dark`) |
|-------|-----------------|----------------|
| `--surface-primary` | `--palette-100` | `--palette-800` |
| `--surface-primary-strong` | `--palette-500` | `--palette-600` |
| `--surface-primary-subtle` | `--palette-50` | `--palette-900` |
| `--surface-primary-muted` | `--palette-200` | `--palette-700` |
| `--text-on-primary` | `--palette-50` | `--palette-50` |
| `--text-heading-primary` | `--palette-900` | `--palette-100` |
| `--text-accent` | `--palette-600` | `--palette-300` |
| `--icon-primary` | `#000000` | `#FFFFFF` |
| `--icon-on-primary` | `--palette-50` | `--palette-950` |
| `--gradient-from` | `--palette-400` | `--palette-600` |
| `--gradient-to` | `--palette-600` | `--palette-800` |
| `--chart-primary` | `--palette-600` | `--palette-400` |
| `--chart-secondary` | `--palette-300` | `--palette-600` |
| `--chart-tertiary` | `--palette-100` | `--palette-800` |

### Recharts Exception
SVG `stroke`/`fill` attributes in recharts `<Line>`, `<Bar>` components cannot resolve CSS variables. These components still receive the raw `primaryColor` hex prop directly.

## Stack Compliance
- All palette components have `"use client"` directives (Next.js App Router ready)
- All imports within palette module use relative paths (no `@/` aliases)
- CSS variable-driven theming: `var(--card-padding)`, `var(--card-radius)`, etc.
- No hardcoded Tailwind color classes in palette components
- Supabase settings hook ready (localStorage fallback until keys provided)
- Settings use dot-prefix keys: `palette.cardPadding`, `palette.h1FontSize`, etc.
- Clean barrel export from `client/src/palette/index.ts`

## Key Features
- Color palette generator (hex input + native color picker -> Tailwind shades 50-950)
- Light/Dark mode toggle for the main site
- Light/Dark preview toggle for the example components area
- Design Token controls in a collapsible left sidebar (card padding, radius, font sizes incl. H3, spacing, border width)
- 18 example UI component previews matching Coolors.co Tailwind visual baseline
- Responsive grid: 3-col desktop, 2-col tablet, 1-col mobile with 30px gap
- Font: Inter (Google Fonts) applied to preview area
- All example components responsive internally (pricing/stats/course: 1→3 cols, categories/buttons: 2→4 cols)
- Default design tokens: 20px border-radius, 24px padding, 40/30/16/15/12px typography scale (H1/H2/H3/Body/Small)
- All components use CSS variable tokens — no hardcoded colors or sizes
- Copy hex values on click
- Supabase-ready settings persistence (with upsert ON CONFLICT)

## Project Structure
```
client/src/
├── palette/                    # Self-contained, portable palette module
│   ├── index.ts               # Barrel export (clean entry point)
│   ├── types.ts               # All TypeScript interfaces
│   ├── components/
│   │   ├── palette-page.tsx   # Main page component (shade injection + layout)
│   │   ├── color-palette.tsx  # Color input + shade generation
│   │   ├── token-controls.tsx # Design token sliders
│   │   └── examples/          # 18 preview UI components (all semantic-token driven)
│   │       ├── hero-section.tsx
│   │       ├── categories-grid.tsx
│   │       ├── finance-cards.tsx
│   │       ├── newsletter-list.tsx
│   │       ├── schedule-timeline.tsx
│   │       ├── profile-card.tsx
│   │       ├── revenue-chart.tsx
│   │       ├── pricing-plans.tsx
│   │       ├── ticket-list.tsx
│   │       ├── course-cards.tsx
│   │       ├── stats-cards.tsx
│   │       ├── settings-cards.tsx
│   │       ├── trend-chart.tsx
│   │       ├── svg-illustration.tsx
│   │       ├── button-states.tsx
│   │       ├── calendar-widget.tsx
│   │       ├── book-preview.tsx
│   │       └── stats-chart.tsx
│   ├── hooks/
│   │   ├── useTheme.ts        # Light/dark mode context
│   │   ├── usePalette.ts      # Color state management
│   │   └── useSettings.ts     # Design token persistence (localStorage + Supabase)
│   ├── assets/                 # Colocated images (portable with module)
│   │   ├── profile_sarah.png  # Profile card headshot
│   │   ├── avatar_*.png       # Ticket list user avatars (4)
│   │   ├── course_*.png       # Course card thumbnails (3)
│   │   └── book_cover_graphic.png  # Book preview decorative graphic
│   ├── lib/
│   │   ├── color-utils.ts     # Hex/HSL conversion, shade generation, generateTailwindShades()
│   │   └── supabase.ts        # Supabase client (optional)
│   └── styles/
│       └── tokens.css         # CSS custom property definitions + semantic shade tokens
├── components/ui/             # shadcn/ui base components
├── pages/
│   └── home.tsx               # Renders PalettePage
└── App.tsx                    # Router + providers

## Turborepo Extraction
The entire `client/src/palette/` directory can be moved to `packages/palette/src/` in a Turborepo monorepo. It has:
- No path alias dependencies
- Clean barrel export
- "use client" on all interactive components
- Relative imports only
- Self-contained PalettePage component
```

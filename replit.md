# Tailwind Colors - Design System Dashboard

## Overview
A design system dashboard inspired by Coolors.co's Tailwind page. Serves as a single source of truth CSS control center for a SaaS application. Users can input a hex color and see it applied across 18 real-world UI component previews. Designed to be extracted into a Turborepo monorepo as `packages/palette`.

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
| `--gradient-fill` | `linear-gradient(135deg, ...)` | `linear-gradient(135deg, ...)` |
| `--gradient-fill-text` | `linear-gradient(90deg, ...)` | `linear-gradient(90deg, ...)` |
| `--chart-primary` | `--palette-600` | `--palette-400` |
| `--chart-secondary` | `--palette-300` | `--palette-600` |
| `--chart-tertiary` | `--palette-100` | `--palette-800` |
| `--accent-shade-a` | `--palette-300` | `--palette-100` |
| `--accent-shade-b` | `--palette-500` | `--palette-300` |
| `--accent-shade-c` | `--palette-700` | `--palette-500` |

### Accent Shade Model
- **Light mode (300–950)**: Darker tones that are visible against the light background
- **Dark mode (50–700)**: Lighter tones that are visible against the dark background
- Three accent shade tokens (`--accent-shade-a`, `--accent-shade-b`, `--accent-shade-c`) provide varied spectrum usage across components
- Eight randomizable accent tokens (`--accent-rand-1` through `--accent-rand-8`) auto-switch shade ranges per theme:
  - Light: maps to `--palette-300` through `--palette-950`
  - Dark: maps to `--palette-50` through `--palette-700`
  - Used by `categories-grid` and `finance-cards` with Fisher-Yates shuffle for randomized assignment
  - Icon color uses `var(--icon-on-primary)` which flips: light palette-50 (light icons on dark circles) / dark palette-950 (dark icons on light circles)

### Recharts Exception
SVG `stroke`/`fill` attributes in recharts `<Line>`, `<Bar>` components cannot resolve CSS variables. These components still receive the raw `primaryColor` hex prop directly.

## Card Background Standard
All neutral cards use `rgba(255, 255, 255, 0.1)` (white at 10% transparency) via `--card-bg`. This creates a subtle glass overlay effect on any background color. Exceptions:
- **hero-section**: Uses `var(--gradient-fill)` background
- **settings-cards inner cards**: Use `var(--gradient-fill)` background
- **book-preview**: Uses `var(--gradient-fill)` background

## Site Background Defaults
- **Light mode**: `#FFFFFF` (pure white)
- **Dark mode**: `#000000` (pure black)
- Overridable via the **Background** accordion in the sidebar (`bgLight` / `bgDark` in `DesignTokens`)
- CSS variable `--background-color` is injected on `:root` and preview container based on current theme and overrides

## Gradient System
Configurable gradient system with sidebar controls:
- **Toggle**: On/off switch enables/disables gradients globally
- **Shade Stops**: Select 2–3 shade stops from the 50–950 spectrum (default: [400, 600])
- **Angle**: Configurable gradient angle (default: 135°)
- **CSS Variables**: `--gradient-fill` and `--gradient-fill-text` are injected reactively
  - When enabled: `linear-gradient({angle}deg, var(--palette-{stop1}), var(--palette-{stop2}), ...)`
  - When disabled: falls back to `var(--surface-primary-strong)` (solid color)
- **Persistence**: Gradient config persisted to localStorage via `useGradientConfig` hook
- **Components using gradients**: `hero-section.tsx`, `settings-cards.tsx`, `book-preview.tsx` — all use `var(--gradient-fill)`

## Sidebar Accordion Layout
The sidebar is organized into 5 collapsible accordion sections:
1. **Primary Color** (always visible, fixed) — hex input field + native color picker swatch
2. **Background** (default closed) — light/dark background color overrides with color pickers + hex inputs
3. **Gradient** (default closed) — on/off toggle, shade stop chips (2–3 selectable), angle slider, gradient preview bar
4. **Layout** (default closed) — card padding, card radius, spacing unit, border width sliders + Reset All button
5. **Typography** (default closed) — H1/H2/H3/Body/Small font size sliders

Each section is independently expandable/collapsible using the `SidebarAccordion` component.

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
- Sidebar with 5 collapsible accordion sections (Primary Color, Background, Gradient, Layout, Typography)
- Background color override for light and dark modes
- Configurable gradient system (on/off, 2–3 shade stops, angle control)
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
│   ├── types.ts               # All TypeScript interfaces (incl. GradientConfig, bgLight/bgDark)
│   ├── components/
│   │   ├── palette-page.tsx   # Main page component (shade + gradient + bg injection + layout)
│   │   ├── color-palette.tsx  # Color input + shade generation
│   │   ├── token-controls.tsx # Design token sliders (supports section prop: "layout" | "typography")
│   │   ├── sidebar-accordion.tsx # Collapsible accordion section component
│   │   ├── gradient-controls.tsx # Gradient toggle, shade stop chips, angle slider, preview
│   │   └── examples/          # 18 preview UI components (all semantic-token driven)
│   │       ├── hero-section.tsx      # Uses var(--gradient-fill)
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
│   │       ├── settings-cards.tsx    # Uses var(--gradient-fill)
│   │       ├── trend-chart.tsx
│   │       ├── svg-illustration.tsx
│   │       ├── button-states.tsx
│   │       ├── calendar-widget.tsx
│   │       ├── book-preview.tsx      # Uses var(--gradient-fill)
│   │       └── stats-chart.tsx
│   ├── hooks/
│   │   ├── useTheme.ts        # Light/dark mode context
│   │   ├── usePalette.ts      # Color state management
│   │   ├── useSettings.ts     # Design token persistence (localStorage + Supabase)
│   │   └── useGradientConfig.ts # Gradient config persistence (localStorage)
│   ├── assets/                 # Colocated images (portable with module)
│   │   ├── profile_sarah.png  # Profile card headshot
│   │   ├── avatar_*.png       # Ticket list user avatars (4)
│   │   ├── course_*.png       # Course card thumbnails (3)
│   │   └── book_cover_graphic.png  # Book preview decorative graphic
│   ├── lib/
│   │   ├── color-utils.ts     # Hex/HSL conversion, shade generation, generateTailwindShades()
│   │   └── supabase.ts        # Supabase client (optional)
│   └── styles/
│       └── tokens.css         # CSS custom property definitions + semantic shade tokens + gradient defaults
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

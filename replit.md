# Palette Pipeline - Design System Dashboard

## Overview
A design system dashboard inspired by Coolors.co's Tailwind page. Serves as the **single source of truth** CSS control center for the Musekit SaaS platform. Users pick a primary color, select a style preset for their use case, customize fonts/spacing/shadows, and see changes applied across 18 real-world UI component previews. Designed to be extracted as `packages/palette` in a Turborepo monorepo.

## Architecture
- **Frontend**: React 18 + TypeScript with Vite, Tailwind CSS v3.4, shadcn/ui components
- **Backend**: Express.js (minimal - primarily frontend-focused app)
- **Routing**: wouter (Vite dev environment), ready for Next.js App Router
- **Charts**: recharts
- **State**: React hooks (localStorage persistence, Supabase-ready)
- **Styling**: All CSS custom properties (no hardcoded Tailwind color classes in palette module)

## Style Preset System
8 use-case presets that bundle typography, spacing, shadows, fonts, and border style into one-click configurations:

| Preset | Fonts (Body / Heading) | Key Traits |
|--------|----------------------|------------|
| Clean & Airy | DM Sans / Inter | 24px padding, 20px radius, subtle shadow, general SaaS |
| Compact & Dense | Inter / Inter | 16px padding, 8px radius, no shadow, tight spacing, analytics |
| Bold & Modern | Outfit / Space Grotesk | 28px padding, 16px radius, strong shadow, large headings |
| Minimal | Inter / Inter | 20px padding, 12px radius, no shadow, no borders, dev tools |
| Playful & Friendly | Nunito / Nunito | 24px padding, 28px radius, medium shadow, community apps |
| Corporate & Professional | Lato / Lato | 20px padding, 8px radius, subtle shadow, enterprise B2B |
| Editorial & Content | Source Serif 4 / Playfair Display | 32px padding, 12px radius, serif headings, publishing |
| Dashboard & Technical | JetBrains Mono / Space Grotesk | 16px padding, 4px radius, no shadow, admin panels |

### Override Model
1. **Default** = baseline token values (what we built as the initial design)
2. **Style Preset** = one-click bundle that overrides Default with curated values
3. **Advanced Overrides** = individual fine-tuning on top of the active preset
4. **Reset to Defaults** = escape hatch back to baseline

Presets are persisted to localStorage (key: `palette-style-preset`). The `useStylePreset` hook manages preset application/clearing.

## Reactive Shade System
When the user changes the primary color, `generateTailwindShades(baseColor)` runs in `palette-page.tsx`'s `useEffect` and injects `--palette-50` through `--palette-950` as CSS variables on `:root`.

### Semantic Color Tokens
Defined in `tokens.css` for all 4 theme scopes (`:root`, `.dark`, `.palette-preview-light`, `.palette-preview-dark`):

| Token | Light (`:root`) | Dark (`.dark`) |
|-------|-----------------|----------------|
| `--surface-primary` | `--palette-100` | `--palette-700` |
| `--surface-primary-strong` | `--palette-500` | `--palette-500` |
| `--surface-primary-subtle` | `--palette-50` | `--palette-800` |
| `--surface-primary-muted` | `--palette-200` | `--palette-700` |
| `--text-on-primary` | `--palette-50` | `--palette-50` |
| `--text-heading-primary` | `--palette-900` | `--palette-100` |
| `--text-accent` | `--palette-600` | `--palette-300` |
| `--icon-primary` | `#000000` | `#FFFFFF` |
| `--icon-on-primary` | `--palette-50` | `--palette-950` |
| `--accent-shade-a/b/c` | `300/500/700` | `100/300/500` |
| `--accent-rand-1–5` | Dynamic (accentRange) | Dynamic (accentRange) |

### New Design Tokens (v2)
| Token | CSS Variable | Default | Description |
|-------|-------------|---------|-------------|
| `bodyFont` | `--body-font` | Inter | Body text font family |
| `headingFont` | `--heading-font` | Inter | Heading font family |
| `shadowStyle` | `--shadow-style` | subtle | Box shadow (none/subtle/medium/strong) |
| `letterSpacing` | `--letter-spacing` | 0px | Letter spacing |
| `lineHeight` | `--line-height` | 1.5 | Line height |
| `accentRangeMin` | (dynamic injection) | 300 | Min shade for accent/chart colors |
| `accentRangeMax` | (dynamic injection) | 700 | Max shade for accent/chart colors |

Shadow style mapping:
- `none` → `none`
- `subtle` → `0 1px 3px rgba(0,0,0,0.08)`
- `medium` → `0 4px 12px rgba(0,0,0,0.12)`
- `strong` → `0 8px 24px rgba(0,0,0,0.16)`

### Accent Range System
- Designer-configurable shade range via `accentRangeMin` and `accentRangeMax` tokens (default: 300–700)
- `--accent-rand-1` through `--accent-rand-5` are dynamically computed: 5 evenly-spaced shades across the selected range, each snapped to the nearest valid Tailwind shade
- Chart tokens (`--chart-primary`, `--chart-secondary`, `--chart-tertiary`) are also dynamically derived from the accent range (75%/50%/25% of range span)
- Controlled via AccentRangeControl component in Advanced Overrides → Accent Colors
- Each style preset includes curated accent ranges (e.g., Playful: 200–600, Dashboard: 400–800)
- Icon color is always white (`var(--contrast-high)`)

### Recharts Exception
SVG `stroke`/`fill` attributes in recharts `<Line>`, `<Bar>` components cannot resolve CSS variables. These components still receive the raw `primaryColor` hex prop directly.

## Font System
- 12 curated Google Fonts: Inter, Plus Jakarta Sans, DM Sans, Poppins, Nunito, Lato, Merriweather, Playfair Display, Source Serif 4, JetBrains Mono, Space Grotesk, Outfit
- Dynamic loading via `loadGoogleFont()` — injects `<link>` tags into `<head>` on demand
- No duplicate loading — tracked via `loadedFonts` Set
- `--body-font` and `--heading-font` CSS vars applied to the preview container
- Font loader: `client/src/palette/lib/font-loader.ts`

## Card Background Standard
All neutral cards use `--card-bg`: `rgba(255,255,255,0.1)` in light mode, `rgba(255,255,255,0.06)` in dark mode — paired with stronger borders (`hsl(0 0% 24%)`) for dark-mode visibility. Exceptions: hero-section, settings-cards, book-preview use `var(--gradient-fill)`.

### Dark Mode Contrast
- Inner cards (course cards, pricing non-featured, newsletter items) use `var(--secondary-bg)` instead of `var(--background-color)` to lift off the parent
- Chart bars/lines use computed palette shades (500/300/200) instead of hex alpha-transparency (which vanishes on black)
- SVG illustration shapes use higher `color-mix` percentages (50-70% vs 15-30%) for dark background visibility
- Stats chart donut uses higher min opacity (0.35 vs 0.25) and `--secondary-bg` for bubbles
- **Gradient dark-mode adaptation**: In dark mode, gradient stops are automatically shifted 2 shade steps lighter (e.g., 400→600 becomes 200→400) via `shiftStopLighter()` in `palette-page.tsx`. This applies to both `--gradient-fill` and `--gradient-fill-text`. CSS fallback values in `.dark` and `.palette-preview-dark` also use 200→400.
- **Button States per-cell reactive styling**: Each of the 12 cells (3 variants × 4 states) has unique fill/border/text colors. Uses `useIsDarkPreview` hook with MutationObserver (scoped to nearest preview wrapper) to detect dark vs light mode. Light mode: Primary fills 600/700/800; Secondary fills 100/200/300; Tertiary transparent with palette-600 border. Dark mode: Primary 400/300/200; Secondary 900/800/700; Tertiary transparent with palette-400 border. Disabled states render at 50% opacity.

## Responsiveness
- **Sidebar**: Solid opaque background (`var(--background-color)`), auto-closes when viewport drops below 1024px
- **Page padding**: `px-4 sm:px-[30px]` on header, footer, and main — mobile gets 16px, desktop gets 30px
- **Footer**: `flex-wrap` layout with responsive padding; buttons use smaller padding on mobile
- **Preview grid**: `gap-4 md:gap-[30px]`, container `p-3 sm:p-6`
- **Example components responsive fixes**:
  - Settings Cards & Calendar Widget: `grid-cols-1 sm:grid-cols-3` (stack on mobile)
  - Stats Cards: gap-based spacing instead of borderRight separators
  - Pricing Plans: reduced inner card padding (`calc(var(--card-padding) * 0.7)`)
  - Categories & Finance: responsive icon sizes (`w-10 h-10 sm:w-[60px] sm:h-[60px]`)
  - Course Cards: title truncation + description line-clamp
  - Newsletter List: title/subtitle truncation
  - Book Preview: title line-clamp-2
  - Color Palette: horizontal scroll + min swatch width (28px), hex labels hidden on small screens
  - Accent Range: buttons wrap with 36px min touch targets, 9px label font
- **Chrome button polish**: All header/footer/sidebar toggle buttons have hover bg tint (`var(--secondary-bg)`), active scale, and rounded-lg with `transition-colors`

## Site Background Defaults
- **Light mode**: `#FFFFFF`, **Dark mode**: `#000000`
- Overridable in Advanced Overrides → Surfaces & Backgrounds

## Gradient System
Configurable gradient system with sidebar controls (toggle, 2–3 shade stops, angle). Persisted via `useGradientConfig` hook.

## Export / Import / Reset
- **Export Config**: Downloads full state as `musekit-palette-config.json` (tokens, gradient, baseColor, preset)
- **Import Config**: Reads JSON file and applies all settings
- **Reset to Defaults**: Clears preset, resets all tokens and gradient config to baseline

## Sidebar Layout
The sidebar (300px fixed width) is organized as:
1. **Brand Colors** (always visible) — Primary color picker + hex input
2. **Gradients** (accordion) — On/off toggle, shade stop chips, angle slider, preview
3. **Style Preset** (always visible section) — 2-col grid of 8 clickable use-case preset cards
4. **Fonts** (always visible section) — Body Font + Heading Font dropdowns (Google Fonts)
5. **Advanced Overrides** (accordion, default closed)
   - Sub: **Accent Colors** — Shade range picker (min/max) for accent-rand and chart tokens
   - Sub: **Typography Scale** — H1-Small font size sliders + letter spacing + line height
   - Sub: **Cards & Containers** — Card padding, radius, border width + shadow style selector
   - Sub: **Surfaces & Backgrounds** — Light/dark background color pickers
   - Sub: **Spacing** — Spacing unit slider
6. **Export / Import / Reset** (always visible at bottom)

## Stack Compliance
- All palette components have `"use client"` directives (Next.js App Router ready)
- All imports within palette module use relative paths (no `@/` aliases)
- CSS variable-driven theming throughout
- Supabase settings hook ready (localStorage fallback until keys provided)
- Settings use dot-prefix keys: `palette.cardPadding`, `palette.bodyFont`, etc.
- Clean barrel export from `client/src/palette/index.ts`

## Project Structure
```
client/src/
├── palette/
│   ├── index.ts               # Barrel export
│   ├── types.ts               # DesignTokens, StylePreset, GradientConfig interfaces + defaults
│   ├── data/
│   │   └── style-presets.ts   # 8 use-case preset definitions
│   ├── components/
│   │   ├── palette-page.tsx   # Main page (injection, sidebar, preview grid)
│   │   ├── color-palette.tsx  # Color input + shade generation
│   │   ├── token-controls.tsx # Sliders + shadow selector (sections: typography/cards/spacing)
│   │   ├── sidebar-accordion.tsx # Collapsible accordion component
│   │   ├── gradient-controls.tsx # Gradient toggle, stops, angle, preview
│   │   ├── style-preset-grid.tsx # 2-col grid of 8 preset cards
│   │   ├── font-selector.tsx  # Body/Heading font dropdowns
│   │   ├── export-import.tsx  # Export/Import/Reset buttons
│   │   ├── accent-range-control.tsx # Shade range picker for accent/chart colors
│   │   └── examples/          # 18 preview UI components
│   ├── hooks/
│   │   ├── useTheme.ts        # Light/dark mode context
│   │   ├── usePalette.ts      # Color state management
│   │   ├── useSettings.ts     # Design token persistence (localStorage + Supabase)
│   │   ├── useGradientConfig.ts # Gradient config persistence
│   │   └── useStylePreset.ts  # Preset selection, application, clearing
│   ├── assets/                # Colocated images
│   ├── lib/
│   │   ├── color-utils.ts     # Shade generation
│   │   ├── font-loader.ts     # Google Fonts dynamic loading
│   │   └── supabase.ts        # Supabase client (optional)
│   └── styles/
│       └── tokens.css         # CSS custom properties (all 4 scopes)
├── components/ui/             # shadcn/ui base components
├── pages/
│   └── home.tsx               # Renders PalettePage
└── App.tsx                    # Router + providers
```

## Turborepo Extraction
The entire `client/src/palette/` directory can be moved to `packages/palette/src/` in a Turborepo monorepo. It has:
- No path alias dependencies
- Clean barrel export
- "use client" on all interactive components
- Relative imports only
- Self-contained PalettePage component

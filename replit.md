# Palette Pipeline - Design System Dashboard

## Overview
A design system dashboard inspired by Coolors.co's Tailwind page. Serves as the **single source of truth** CSS control center for the Musekit SaaS platform. Users pick a primary color, select a style preset for their use case, customize fonts/spacing/shadows, and see changes applied across 19 real-world UI component previews (including semantic colors). Designed to be extracted as `packages/palette` in a Turborepo monorepo.

## Architecture
- **Frontend**: React 18 + TypeScript with Vite, Tailwind CSS v3.4, shadcn/ui components
- **Backend**: Express.js (minimal - primarily frontend-focused app)
- **Routing**: wouter (Vite dev environment), ready for Next.js App Router
- **Charts**: recharts
- **State**: React hooks (localStorage persistence, Supabase-ready)
- **Styling**: All CSS custom properties (no hardcoded Tailwind color classes in palette module)

## Design Token System (v4)

### Core Tokens
| Token | CSS Variable | Default | Description |
|-------|-------------|---------|-------------|
| `cardPadding` | `--card-padding` | 24px | Card/container padding |
| `cardRadius` | `--card-radius` | 20px | Card border radius |
| `borderWidth` | `--border-width` | 1px | Border width |
| `spacingUnit` | `--spacing-unit` | 16px | Base spacing unit (wired to all preview gaps/margins) |
| `shadowStyle` | `--shadow-style` | subtle | Box shadow (none/subtle/medium/strong) |

### Typography Tokens
| Token | CSS Variable | Default |
|-------|-------------|---------|
| `h1FontSize` | `--h1-font-size` | 40px |
| `h2FontSize` | `--h2-font-size` | 30px |
| `h3FontSize` | `--h3-font-size` | 16px |
| `bodyFontSize` | `--body-font-size` | 15px |
| `smallFontSize` | `--small-font-size` | 12px |
| `letterSpacing` | `--letter-spacing` | 0px |
| `lineHeight` | `--line-height` | 1.5 |
| `bodyFont` | `--body-font` | Inter |
| `headingFont` | `--heading-font` | Inter |

### Button Tokens
| Token | CSS Variable | Default |
|-------|-------------|---------|
| `buttonRadius` | `--button-radius` | 8px |
| `buttonPaddingX` | `--button-padding-x` | 16px |
| `buttonPaddingY` | `--button-padding-y` | 8px |
| `buttonFontSize` | `--button-font-size` | 14px |

### Input Tokens
| Token | CSS Variable | Default |
|-------|-------------|---------|
| `inputRadius` | `--input-radius` | 6px |
| `inputBorderWidth` | `--input-border-width` | 1px |
| `inputPaddingX` | `--input-padding-x` | 12px |
| `inputPaddingY` | `--input-padding-y` | 8px |
| `inputFontSize` | `--input-font-size` | 14px |

### Badge Tokens
| Token | CSS Variable | Default |
|-------|-------------|---------|
| `badgeRadius` | `--badge-radius` | 999px (pill) |
| `badgePaddingX` | `--badge-padding-x` | 10px |
| `badgePaddingY` | `--badge-padding-y` | 2px |

### Transition Tokens
| Token | CSS Variable | Default |
|-------|-------------|---------|
| `transitionDuration` | `--transition-duration` | 150ms |
| `transitionEasing` | `--transition-easing` | ease-out |

### Surface Tokens
| Token | CSS Variable | Default |
|-------|-------------|---------|
| `bgLight` | (dynamic) | #FFFFFF |
| `bgDark` | (dynamic) | #000000 |

### Extended Token Categories (v4 — declaration-only, no UI controls yet)
- **Interactive States**: hoverEffect, focusRingWidth, buttonClickFeedback, cardClickFeedback, pageTransitionFade
- **Dark Mode Control**: darkModeOption, darkCardDepth, darkAccentBrightness
- **Data Visualization**: chartBarThickness, chartBarRadius, chartLineWidth, chartLineCurve, chartDots, chartGridLines, chartGridStyle, chartAreaFill, chartAreaOpacity, chartColorStrategy
- **Tables**: tableStyle, tableRowBorders, tableHeaderStyle
- **Forms**: labelPosition, requiredFieldIndicator, errorMessageStyle
- **Loading States**: skeletonStyle, emptyStateStyle
- **Notifications**: toastPosition
- **Accessibility**: contrastEnforcement, respectReducedMotion
- **Print**: printStyles
- **Scroll & Page**: smoothScroll, scrollToTopButton
- **Layout Extras**: contentDensity, sectionSpacing, containerMaxWidth, pageHeaderStyle, stickyHeader
- **Divider**: dividerStyle

CSS variables for these tokens defined in all 4 theme scopes. All 8 presets include values for these properties. Token types include `boolean` and `number` (chartAreaOpacity) alongside strings — `updateToken` signature widened to `string | number | boolean`, with proper serialization/deserialization in `useSettings`.

### Sidebar Controls for Extended Tokens (Prompt 24)
- 12 new `SidebarAccordion` sections added after "CSS Output" in the sidebar
- Reusable control components in `setting-controls.tsx`: `SelectControl`, `ToggleControl`, `RangeControl`, `TextInputControl`
- All controls call `updateToken(key, value)` with proper typing
- CSS variable injection in the main useEffect now includes: hover transform/shadow, focus ring width, click scale, content density gap, section spacing, container max width, table stripe/border opacity, dark depth offset, dark accent saturation, chart bar size/radius/line width, divider style/color, skeleton animation, smooth scroll class toggle

### Additional Hooks & Components (Prompt 23)
- `useChartConfig` hook: translates chart-related DesignTokens into typed Recharts `ChartConfig` object
- `ThemeToggle` component: light/dark mode toggle with hydration safety, respects `darkModeOption` token
- `ScrollToTop` component: floating button, appears after 300px scroll, respects `enabled` prop
- FOUC prevention: `body { opacity: 0 }` → `body.ready { opacity: 1 }` after CSS vars are set

## Semantic Color System
- `generateSemanticColors(primaryHex)` in `color-utils.ts` — hybrid anchored-hue approach
- Anchors: success=142°, warning=38°, danger=4°, info=primary hue
- Saturation/lightness derived from primary with floors/ceilings (S: 40-90%, L: 35-65%)
- 85% hue blend weight toward target hue for recognizability
- CSS vars `--status-success/warning/danger/info` injected via JS, auto-update with primary
- Read-only swatches in sidebar under "Status Colors" section
- Used by: ticket-list badges, stats-cards change badges, semantic-colors component alerts, revenue/trend chart badges

## Chrome Button System
- `.chrome-btn` CSS classes in `tokens.css` for all page chrome buttons (header, footer, sidebar)
- Variants: `.chrome-btn-primary` (solid fill), `.chrome-btn-ghost` (outline), `.chrome-btn-icon` (square icon)
- CSS `:hover` and `:active` states — no inline JS hover handlers
- Chrome buttons do NOT respond to preview token changes

## CSS Output Panel
- Live-updating CSS `:root {}` block in sidebar under "CSS Output" accordion
- Includes all tokens: typography, cards, buttons, inputs, badges, transitions, spacing, surfaces, semantic colors
- "Copy All" button for clipboard export
- Valid CSS ready to paste into any project

## Style Preset System
8 use-case presets that bundle all token categories (typography, spacing, shadows, fonts, buttons, inputs, badges, transitions):

| Preset | Fonts (Body / Heading) | Key Traits |
|--------|----------------------|------------|
| Clean & Airy | DM Sans / Inter | 24px padding, 20px radius, pill buttons, general SaaS |
| Compact & Dense | Inter / Inter | 16px padding, 8px radius, square buttons, 100ms transitions |
| Bold & Modern | Outfit / Space Grotesk | 28px padding, 12px button radius, strong shadow |
| Minimal | Inter / Inter | 20px padding, 6px button radius, 120ms transitions |
| Playful & Friendly | Nunito / Nunito | 28px radius, pill buttons/badges, 250ms bouncy transitions |
| Corporate & Professional | Lato / Lato | 4px button radius, square badges, 150ms ease |
| Editorial & Content | Source Serif 4 / Playfair Display | 8px button radius, serif headings, 200ms ease-out |
| Dashboard & Technical | JetBrains Mono / Space Grotesk | 2px radius, tight density, 100ms linear |

## Responsive Token Scaling
JS-based responsive scaling in `palette-page.tsx` (not CSS media queries, which can't override inline style injection):
- `MOBILE_TOKEN_DEFAULTS` map defines scaled-down values for viewports < 640px
- `isMobile` state tracked via `matchMedia("(max-width: 639px)")` listener
- The `r(key)` resolver in the token injection `useEffect`: if mobile AND token value equals desktop default, use mobile default instead
- Once user adjusts a slider (value differs from default), their value is used on all viewports
- Mobile scaled defaults: Card padding 24→16px, radius 20→14px, h1 40→28px, h2 30→22px, h3 16→14px, body 15→14px, small 12→11px, spacing 16→12px, button padding 16→12px/8→6px, input padding 12→10px/8→6px, badge padding 10→8px

## Spacing Architecture
All preview components use `var(--spacing-unit)` consistently:
- Section headers: `margin-bottom: var(--spacing-unit)`
- Card grids: `gap: var(--spacing-unit)` or `gap: calc(var(--spacing-unit) * 0.75)`
- Inner element gaps: `gap: calc(var(--spacing-unit) * 0.5)`
- Inner card padding: `calc(var(--card-padding) * 0.65)` standard
- Inner card radius: `calc(var(--card-radius) * 0.5)` standard
- Preview grid: `gap: var(--spacing-unit)`, container: `padding: var(--card-padding)`

## Reactive Shade System
When the user changes the primary color, `generateTailwindShades(baseColor)` runs in `palette-page.tsx`'s `useEffect` and injects `--palette-50` through `--palette-950` as CSS variables on `:root`.

### Color Token Mapping
Defined in `tokens.css` for all 4 theme scopes (`:root`, `.dark`, `.palette-preview-light`, `.palette-preview-dark`):

| Token | Light (`:root`) | Dark (`.dark`) |
|-------|-----------------|----------------|
| `--surface-primary` | `--palette-100` | `--palette-700` |
| `--surface-primary-strong` | `--palette-500` | `--palette-500` |
| `--surface-primary-subtle` | `--palette-50` | `--palette-800` |
| `--text-on-primary` | `--palette-50` | `--palette-50` |
| `--text-accent` | `--palette-600` | `--palette-300` |
| `--accent-shade-a/b/c` | `300/500/700` | `100/300/500` |
| `--accent-rand-1–5` | Dynamic (accentRange) | Dynamic (accentRange) |

### Accent Range System
- Configurable shade range via `accentRangeMin`/`accentRangeMax` tokens (default: 300–700)
- `--accent-rand-1` through `--accent-rand-5` dynamically computed as 5 evenly-spaced shades
- Chart tokens (`--chart-primary/secondary/tertiary`) derived from accent range

### Recharts Exception
SVG `stroke`/`fill` in recharts cannot resolve CSS variables — raw hex passed directly.

## Font System
12 curated Google Fonts loaded dynamically via `loadGoogleFont()` — no duplicates, on-demand `<link>` injection.

## Sidebar Layout
1. **Brand Colors** — Primary color picker + hex input
2. **Gradients** (accordion) — Toggle, shade stops, angle, preview
3. **Style Preset** — 2-col grid of 8 preset cards
4. **Fonts** — Body + Heading font dropdowns
5. **Status Colors** (accordion) — Read-only semantic color swatches
6. **Advanced Overrides** (accordion)
   - Accent Colors, Typography Scale, Cards & Containers
   - **Buttons** — radius, paddingX/Y, fontSize sliders
   - **Inputs** — radius, borderWidth, paddingX/Y, fontSize sliders
   - **Badges** — radius, paddingX/Y sliders
   - **Transitions** — duration slider + easing selector
   - Surfaces & Backgrounds, Spacing
7. **CSS Output** (accordion) — Live CSS block + Copy button
8. **Export / Import / Reset**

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
│   │   ├── token-controls.tsx # Sliders + selectors (7 sections)
│   │   ├── sidebar-accordion.tsx
│   │   ├── gradient-controls.tsx
│   │   ├── style-preset-grid.tsx
│   │   ├── font-selector.tsx
│   │   ├── export-import.tsx
│   │   ├── accent-range-control.tsx
│   │   ├── css-output.tsx     # Live CSS output panel
│   │   └── examples/          # 19 preview UI components (incl. semantic-colors)
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   ├── usePalette.ts
│   │   ├── useSettings.ts
│   │   ├── useGradientConfig.ts
│   │   └── useStylePreset.ts
│   ├── assets/
│   ├── lib/
│   │   ├── color-utils.ts     # Shade gen + semantic colors
│   │   ├── font-loader.ts
│   │   └── supabase.ts
│   └── styles/
│       └── tokens.css         # CSS custom properties + chrome buttons + responsive scaling
├── components/ui/
├── pages/
│   └── home.tsx
└── App.tsx
```

## Embedded Mode (Prompt 27)
`PalettePage` accepts an optional `embedded?: boolean` prop (default `false`).

- **Standalone mode** (`embedded={false}`): Full-page layout with fixed sidebar, sticky header, mobile overlay backdrop. Renders exactly as before.
- **Embedded mode** (`embedded={true}`): Admin-friendly layout — no fixed sidebar, no header, no mobile overlay. Controls render inline in a scrollable bordered panel within a responsive 2-column grid. Heading row matches admin setup page pattern (icon + "CSS Dashboard" title + theme toggle + export/import).

Implementation details:
- Sidebar controls extracted to `renderControls()` helper, reused in both modes
- Preview content extracted to `renderExamples()`, `renderPreviewThemeToggle()`, and `renderExportImport()` helpers
- Only `palette-page.tsx` was modified — all other files unchanged
- All `data-testid` attributes preserved across both modes
- All hooks/state management unchanged — conditional branching only in render

## Stack Compliance
- All palette components have `"use client"` directives (Next.js App Router ready)
- All imports within palette module use relative paths (no `@/` aliases)
- No shadcn/ui or external component library dependencies
- Only npm deps: `react`, `lucide-react`, `recharts`, `@supabase/supabase-js`
- CSS variable-driven theming throughout
- Supabase settings hook ready (ESM import, `process.env.NEXT_PUBLIC_*`, localStorage fallback)
- Clean barrel export from `client/src/palette/index.ts` — all components, hooks, utilities, and types exported
- Accessibility: `aria-label` on all icon-only buttons, `role="switch"` on gradient toggle, `role="group"` on theme toggle
- `SHADOW_MAP` shared constant in `types.ts` (single source of truth, no duplication)
- `ExampleComponentProps` interface kept for all preview components; `primaryColor` only destructured in components that use it (recharts chart components)

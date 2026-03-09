# Palette Pipeline - Design System Dashboard

## Overview
Palette Pipeline is a design system dashboard inspired by Coolors.co's Tailwind page, intended to serve as the single source of truth CSS control center for the Musekit SaaS platform. Users can select a primary color, choose a style preset, customize various design tokens (fonts, spacing, shadows), and instantly see these changes reflected across 19 real-world UI component previews. The project aims to be highly customizable and easily extractable as a design package within a larger monorepo structure. It focuses on providing a comprehensive and intuitive interface for managing a consistent visual identity.

## User Preferences
Not specified.

## System Architecture
The application is built with **React 18 and TypeScript** using **Vite** for the frontend, styled with **Tailwind CSS v3.4** and leveraging **shadcn/ui** components. Routing is handled by **wouter** for the Vite development environment, with readiness for Next.js App Router. **recharts** is used for data visualization. State management primarily relies on **React hooks**, with built-in **localStorage persistence** and readiness for **Supabase integration**. All styling is driven by **CSS custom properties**, ensuring no hardcoded Tailwind color classes within the core palette module.

### Design Token System
The system utilizes a comprehensive set of design tokens categorized into:
- **Core Tokens**: `cardPadding`, `cardRadius`, `borderWidth`, `spacingUnit`, `shadowStyle`.
- **Typography Tokens**: Controls font sizes (`h1FontSize` to `smallFontSize`), `letterSpacing`, `lineHeight`, and font families (`bodyFont`, `headingFont`).
- **Button Tokens**: `buttonRadius`, `buttonPaddingX`, `buttonPaddingY`, `buttonFontSize`.
- **Input Tokens**: `inputRadius`, `inputBorderWidth`, `inputPaddingX`, `inputPaddingY`, `inputFontSize`.
- **Badge Tokens**: `badgeRadius`, `badgePaddingX`, `badgePaddingY`.
- **Transition Tokens**: `transitionDuration`, `transitionEasing`.
- **Surface Tokens**: `bgLight`, `bgDark`.
- **Extended Token Categories**: Includes advanced controls for interactive states, dark mode, data visualization, tables, forms, loading states, notifications, accessibility, print, scroll, and layout extras. These tokens are designed for future UI control integration and support `string`, `number`, and `boolean` types.

### Semantic Color System
A dynamic semantic color system generates `success`, `warning`, `danger`, and `info` colors based on the chosen primary color, using a hybrid anchored-hue approach. These colors automatically update and are used in various UI components like badges and charts.

### Chrome Button System
A dedicated CSS system (`.chrome-btn`) handles styling for all page chrome elements (header, footer, sidebar) with variants for primary, ghost, and icon buttons, featuring pure CSS hover and active states.

### CSS Output Panel
A live-updating CSS `:root {}` block in the sidebar displays all current design tokens, with a "Copy All" functionality for easy export.

### Style Preset System
Eight predefined style presets are available, bundling complete sets of design tokens to offer quick thematic changes suitable for different use cases (e.g., "Clean & Airy" for SaaS, "Bold & Modern," "Corporate & Professional").

### Responsive Token Scaling
A JavaScript-based responsive scaling mechanism adjusts token values for smaller viewports (below 640px) by applying `MOBILE_TOKEN_DEFAULTS` when a token's value matches its desktop default. User adjustments override these scaled defaults.

### Spacing Architecture
All UI components consistently utilize `var(--spacing-unit)` and `var(--card-padding)` for layout and internal element spacing, ensuring a cohesive design across the application.

### Reactive Shade System
Changing the primary color dynamically generates a full range of Tailwind shades (`--palette-50` to `--palette-950`) as CSS variables. Color tokens are mapped to these shades differently for light and dark themes. An "Accent Range System" allows configuration of dynamic accent shades derived from the primary palette.

### Font System
Dynamically loads 12 curated Google Fonts on demand, ensuring efficient font management.

### Embedded Mode
The `PalettePage` component supports an optional `embedded` prop, allowing it to render in two distinct layouts: a full-page standalone mode and an admin-friendly embedded mode. The embedded mode uses relative sidebar positioning (not fixed), removes the header, and sits inside the admin shell's content area.

### ThemeInjector (Prompt 32, expanded Prompt 38)
`ThemeInjector` is a "use client" component that renders `null`. On mount it:
- Fetches all `palette.*` settings from Supabase via `getSupabaseClientAsync()`
- Injects ~75 CSS variables covering: primary shades (`--primary-50`–`--primary-950`), palette shades (`--palette-50`–`--palette-950` with closest-shade mapping), `--palette-primary`, semantic status colors, contrast colors, typography (including `--small-font-size`, `--letter-spacing`), layout (`--spacing-unit`, `--shadow-style` with cardShadow/shadowStyle fallback), buttons, inputs, badges, transitions, accent range (`--accent-rand-1`–`--accent-rand-5`), chart colors, gradients (`--gradient-fill`, `--gradient-fill-text`), background, tables, dark mode depth/saturation, dividers, skeleton animation
- Toggles `.smooth-scroll` class on `<html>` and adds `.ready` on `<body>`
- Loads Google Fonts for `bodyFont`/`headingFont` via `loadGoogleFont()`
- Uses a MutationObserver on `<html class>` to re-apply when dark mode toggles
- Wraps all Supabase calls in try/catch — does nothing if DB is unavailable or no settings exist

### Gradient Config Persistence (Prompt 38)
`useGradientConfig.ts` now reads gradient config from Supabase on mount (`palette.gradientEnabled`, `palette.gradientStops`, `palette.gradientAngle`) using `getSupabaseClientAsync()`, and writes via upsert on update. LocalStorage is kept as a fast cache. Supabase values take priority over localStorage.

Supabase client (`lib/supabase.ts`) uses a dynamic `import("@musekit/database")` with `/* @vite-ignore */` so it resolves in the monorepo but gracefully falls back to `null` in the standalone Repl.

### Stack Compliance
The project adheres to several compliance standards:
- All palette components are marked with `"use client"` for Next.js App Router compatibility.
- Uses relative paths for internal imports to avoid alias conflicts.
- Minimal external component library dependencies, relying primarily on `react`, `lucide-react`, `recharts`, and `@supabase/supabase-js`.
- Employs a CSS variable-driven theming approach.
- Includes `aria-label` attributes for accessibility on interactive elements.

## External Dependencies
- **Tailwind CSS v3.4**: For utility-first styling.
- **shadcn/ui**: For pre-built UI components.
- **wouter**: For client-side routing in the development environment.
- **recharts**: For charting and data visualization.
- **lucide-react**: For iconography.
- **@supabase/supabase-js**: For potential Supabase integration (state persistence).
- **Google Fonts**: Dynamically loaded for typography.
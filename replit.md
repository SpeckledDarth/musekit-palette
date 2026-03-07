# Tailwind Colors - Design System Dashboard

## Overview
A design system dashboard inspired by Coolors.co's Tailwind page. Serves as a single source of truth CSS control center for a SaaS application. Users can input a hex color and see it applied across 17+ real-world UI component previews.

## Architecture
- **Frontend**: React + TypeScript with Vite, Tailwind CSS, shadcn/ui components
- **Backend**: Express.js (minimal - primarily frontend-focused app)
- **Routing**: wouter
- **Charts**: recharts
- **State**: React useState (no backend persistence needed for MVP)

## Key Features
- Color palette generator (hex input → Tailwind shades 50-950)
- Light/Dark mode toggle for the main site
- Light/Dark preview toggle for the example components area
- 17 example UI component previews that react to color changes
- Copy hex values on click

## Project Structure
```
client/src/
├── components/
│   ├── theme-provider.tsx     # Light/dark mode context
│   ├── color-palette.tsx      # Color input + shade generation
│   └── examples/              # All preview UI components
│       ├── hero-section.tsx
│       ├── categories-grid.tsx
│       ├── finance-cards.tsx
│       ├── newsletter-list.tsx
│       ├── schedule-timeline.tsx
│       ├── profile-card.tsx
│       ├── revenue-chart.tsx
│       ├── pricing-plans.tsx
│       ├── ticket-list.tsx
│       ├── course-cards.tsx
│       ├── stats-cards.tsx
│       ├── settings-cards.tsx
│       ├── button-states.tsx
│       ├── calendar-widget.tsx
│       ├── pagination-preview.tsx
│       ├── book-preview.tsx
│       └── stats-chart.tsx
├── lib/
│   ├── color-utils.ts         # Hex/HSL conversion, shade generation
│   └── queryClient.ts
├── pages/
│   └── home.tsx               # Main dashboard page
└── index.css                  # CSS variables, theme tokens, preview scoping

## Design Tokens
- Primary: #2200FF (deep blue/violet)
- Font: Inter (sans), JetBrains Mono (mono)
- Uses HSL-based CSS custom properties
- Preview area uses scoped CSS classes (.dark-preview, .light-preview) 
```

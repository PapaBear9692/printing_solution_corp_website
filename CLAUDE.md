# Printing Solution Corp Website — Project Context

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **CMS**: Payload v3 (headless, running inside Next.js)
- **Database**: PostgreSQL (running in Docker)
- **Styling**: Tailwind CSS v4 + custom CSS variables + runtime theme injection
- **Fonts**: Geist Sans / Geist Mono (default), configurable per-theme
- **Icons**: Lucide React + custom SVG icon maps
- **Animation**: Custom CSS keyframe system + IntersectionObserver-driven JS animations

## Design System (Derived from Reference)

### Color Architecture
The site uses a **runtime-injected CSS variable system** managed via Payload CMS `theme` global.
- Colors are NOT hardcoded in Tailwind config; they are injected as `<style>` tags in `layout.tsx` via `generateThemeCSS(themeData)`.
- Always use `var(--name)` or Tailwind classes mapped to those variables (e.g., `bg-primary`, `text-secondary`).
- Theme supports **light/dark modes** toggled via `data-theme` attribute on `<html>`.

### Core Color Tokens
| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `--primary` | `#002863` (navy) | `#ccdbea` (pale blue) | Hero backgrounds, main brand color |
| `--secondary` | `#00d4aa` (teal) | `#00d4aa` | CTAs, highlights, interactive accents |
| `--accent` | `#ffb800` (amber) | `#ffb800` | Stars, badges, emphasis |
| `--background` | `#ffffff` | `#02070d` | Page background |
| `--foreground` | `#0f172a` | `#f8fafc` | Main text |
| `--surface-elevated` | `rgba(0,76,152,0.04)` | `rgba(255,255,255,0.04)` | Cards, elevated panels |
| `--surface-border` | `rgba(0,76,152,0.1)` | `rgba(255,255,255,0.08)` | Borders, dividers |
| `--text-muted` | `#64748b` | `#64748b` | Secondary text, captions |

**For this printing company**: replace the corporate blue/teal with colors appropriate to printing — e.g., deep ink navy (`#0a1628`), press red or warm copper as secondary, gold foil as accent. Keep the variable architecture identical.

### Typography
- **Headings**: Geist Sans, bold, tight tracking (`tracking-tight`), leading `[1.1]`
- **Body**: Geist Sans, relaxed leading (`leading-relaxed`)
- **Scale**: `text-3xl sm:text-4xl lg:text-5xl` for H1s; `text-base` for body
- Uppercase labels use `text-xs font-semibold uppercase tracking-wider`

### Spacing & Shape
- **Container**: `max-width: 80rem` (xl), `padding-inline: 1rem` (mobile), `2rem` (md+)
- **Border radius base**: `0.625rem` (configurable in theme CMS)
- **Card radius**: `rounded-xl` (1.25x base), `rounded-2xl` (1.8x base)
- **Section padding**: `py-12 lg:py-16` standard; `py-16 md:py-24` for emphasis

## Component Patterns

### Hero Sections
Three impact levels:
1. **High Impact** (`highImpact`): Full-width colored background (`var(--primary)`), SVG dot-pattern decorations, two-column layout (content left, visual right), floating stats overlay, breadcrumb.
2. **Medium Impact** (`mediumImpact`): Container-width, text + media below, minimal decoration.
3. **Low Impact** (`lowImpact`): Same background as high impact but simpler, used for interior pages. Negative margin `-mt-16` to tuck under header.

**Home Hero** (`home-hero.tsx`) is a custom section component (not a block) with:
- Full-screen **MeshBackground** — SVG arch curves (`<path>` quadratic bezier curves) spanning full width, with shimmer particles on select curves.
- **FloatingParticles** — small `div` dots with `animate-float-gentle`, deterministic positions.
- **TrustBadge** — pill-shaped with ping dot, star rating, `color-mix` translucent background.
- **Headline splitting** — first half white, second half `text-secondary`.
- **HeroVisual slider** — 3D carousel with `perspective: 1200px`, `rotateY`, auto-advancing dots with progress-fill animation.
- **ScrollIndicator** — mouse-style scroll hint at bottom center.

### Cards
Standard card pattern:
```tsx
<div className="rounded-xl border bg-background p-6 hover:border-primary/50 transition-colors">
```
For elevated cards:
```tsx
<div className="rounded-xl p-5 bg-surface-elevated border border-surface-border">
```

### Buttons
- **Primary**: `rounded-xl`, `font-semibold`, `bg-secondary`, `text-secondary-foreground`, hover shadow via `color-mix(in srgb, var(--secondary) 45%, transparent)`.
- **Secondary/Outline**: `bg-primary-foreground/10`, `shadow-[0_0_0_1px_color-mix(in_srgb,var(--primary-foreground)_15%,transparent)]`, hover increases opacity and shadow.
- **Ghost**: transparent with border, used in footer newsletter.

### Footer
Multi-tab Payload global:
- Brand + newsletter bar (flex row, logo left, form right)
- Link columns grid (`grid-cols-2 md:grid-cols-6`)
- Office cards with contact details and optional map embed
- Bottom bar with copyright, social gradient icons, region tags
- Accent color selection per column/office via `accentClass()` helper mapping to `text-primary|secondary|accent|success`

## Animation System

### CSS Keyframes (defined in `globals.css`)
| Animation | Duration | Easing | Usage |
|-----------|----------|--------|-------|
| `float-slow` | 20s | ease-in-out | Background decorative elements |
| `float-medium` | 15s | ease-in-out | Mid-speed floats |
| `float-fast` | 10s | ease-in-out | Fast decorative motion |
| `float-gentle` | 6s | ease-in-out | Floating particles |
| `shimmer` | 2.5s | ease-in-out | Loading states, lines |
| `gradient-shift` | 8s | ease | Aurora backgrounds |
| `pulse-glow` | 4s | ease-in-out | Ambient orbs |
| `fade-in-up` | 0.7s | `cubic-bezier(0.16, 1, 0.3, 1)` | Primary entrance |
| `scale-in` | 0.5s | `cubic-bezier(0.16, 1, 0.3, 1)` | Card/modal entrance |
| `slide-in-right` | 0.6s | `cubic-bezier(0.16, 1, 0.3, 1)` | Side entrances |
| `progress-fill` | 5s | linear | Hero slider dot progress |
| `marquee` | 40s | linear | Infinite scroll logos |
| `mesh-rotate` | 60s | linear | Decorative mesh rotation |

### Utility Classes
- `.glass` — `backdrop-blur(20px) saturate(180%)` + `var(--surface-elevated)`
- `.glass-strong` — `backdrop-blur(40px)`
- `.glass-card` — `backdrop-blur(24px) saturate(150%)` + border
- `.gradient-border` — pseudo-element gradient mask border
- `.text-gradient` — `background-clip: text` using primary + secondary mix
- `.bg-mesh` — stacked radial gradients using glow tokens
- `.shadow-glow` / `.shadow-glow-sm` — box-shadow using glow tokens

### Reduced Motion
All animations respect `@media (prefers-reduced-motion: reduce)` — they are disabled entirely.

### Stagger Pattern
Use `animate-fade-in-up delay-100` through `delay-800` for sequential reveals. Standard delay step is **100ms**.

## Content Architecture (Payload CMS)

### Globals
| Global | Purpose |
|--------|---------|
| `theme` | Site-wide colors, typography, spacing, presets |
| `header` | Navigation structure, mega-menu, CTAs |
| `footer` | Link columns, offices, newsletter, social, copyright |
| `homepage` | Hero content, sections data |

### Collections
| Collection | Purpose |
|------------|---------|
| `pages` | All website pages with blocks array |
| `posts` | Blog/news articles |
| `media` | Images, videos, files |
| `users` | Admin users |

### Blocks System
Reusable content blocks used in page `layout` arrays:
- `CallToAction` — colored banner with rich text + links
- `CardGrid` — configurable column grid (2-4 cols) with icons/images
- `StatsBlock` — icon + number grid
- `Content` — rich text sections
- `MediaBlock` — image/video embeds
- `FAQBlock` — accordion FAQs
- `Form` — multi-field contact forms
- `TeamBlock` — team member cards
- `OfficesBlock` — office location cards
- `ArchiveBlock` — post listings
- `KeyValueBlock` — key-value pairs
- `LinkGridBlock` — link lists
- `ListBlock` — structured lists

### Hero Config
The `hero` field on pages is a group with:
- `type`: `none` | `highImpact` | `mediumImpact` | `lowImpact`
- `richText`: Lexical editor with headings
- `links`: max 2 CTA links
- `media`: upload (required for high/medium impact)
- `heroStats`: array of `{ value, label }` for overlay stats

## File Conventions
- Server components by default; mark `'use client'` for interactivity
- Async server components for data fetching (e.g., `Footer()`, `Header()`)
- Cache globals with `getCachedGlobal(slug, depth)`
- Use `@/path` aliases mapped from project root
- Components in `components/` or co-located with their config
- Block components live in `blocks/BlockName/Component.tsx`
- Block configs live in `blocks/BlockName/config.ts`

## State Management
- **Theme**: React Context + localStorage + `data-theme` attribute
- **Header theme**: Separate context for header background adaptation (dark/light)
- **No Redux/Zustand** — React Context is sufficient

## Performance Rules
- Use `next/image` for all images with `priority` for above-fold
- Use `loading="lazy"` for below-fold images
- Use CSS transforms for animations (never animate `top`/`left`)
- Use `will-change` sparingly, only on actively animating elements
- Use `requestAnimationFrame` for count-up animations (see `metrics-dashboard.tsx`)
- Use `IntersectionObserver` for scroll-triggered animations
- Theme CSS is injected server-side; no flash of unstyled content
- `html` starts at `opacity: 0` and transitions to `opacity: initial` once `data-theme` is set

## Printing-Company Specific Adaptations
When implementing features for this site:
- **Primary color**: Use deep ink navy or rich black instead of corporate blue
- **Secondary**: Consider press red, warm copper, or vibrant magenta (CMYK-inspired)
- **Accent**: Gold foil or bright yellow (spot color feel)
- **Background artifacts**: Replace tech curves with:
  - Halftone dot patterns (varying density circles)
  - Registration marks / crop marks
  - Subtle paper texture overlays
  - Ink splatter or roller-edge motifs
- **Hero visuals**: Show printing presses, paper stacks, foil-stamped materials, color swatches
- **Content positioning**: More left-aligned editorial feel; less centered "SaaS" symmetry
- **Animation**: Keep the same motion language (fade-in-up, float, shimmer) but slow down slightly for a more tactile, physical feel (e.g., `fade-in-up` 0.9s instead of 0.7s)
- **Glass effects**: Reduce blur intensity slightly (`16px` instead of `20px`) to feel more like frosted acetate than digital glass

## Navbar Requirements

The site navbar **must always render with a solid white background** (`bg-white`) regardless of the active theme or color mode.
- Do **not** use `bg-background`, `bg-background/80`, or the `.glass` utility on the navbar.
- Use `border-gray-200` for the navbar border so it remains visible on white.
- The mobile menu drawer must also use `bg-white`.
- Nav link colors should remain readable on white (default theme text colors are dark enough).

## Back-Navigation Content Loading Fix

A common bug in Next.js App Router with client components that start at `opacity: 0` (scroll-triggered animations) is that pressing the browser **Back** button can restore a page where content remains invisible because React/IntersectionObserver state does not re-initialize correctly.

### Fix

A `PageTransitionWrapper` client component forces a full remount of page content on every route change by applying `key={pathname}`:

```jsx
// src/components/PageTransitionWrapper.jsx
'use client'
import { usePathname } from 'next/navigation'

export function PageTransitionWrapper({ children }) {
  const pathname = usePathname()
  return <div key={pathname}>{children}</div>
}
```

This wrapper is placed around `{children}` inside the root layout (`src/app/(frontend)/layout.jsx`).

### Why this works
- Next.js App Router persists layouts across navigations and can reuse component state.
- Client components with `useEffect` + `IntersectionObserver` may not re-fire their entrance animations when the browser restores the page from the back-forward cache.
- Forcing a remount via `key={pathname}` guarantees all `useEffect` hooks and observers run fresh, ensuring content is never stuck at `opacity: 0`.

# Agent Reference — Printing Solution Corp Website

## Project Identity
Fast, visually simple yet pleasing, professional corporate website for a **printing company**.
Tech: Next.js 16 + Payload v3 + PostgreSQL (Docker).

## Core Mandate
All agents must follow the **design system and architecture** established in `CLAUDE.md`. This file exists so any future agent can pick up work cold.

## Architecture Overview

### Directory Structure (Expected)
```
├── app/(frontend)/           # Next.js App Router (public site)
│   ├── layout.tsx            # Root layout: fonts, theme CSS injection, header/footer
│   ├── globals.css           # Tailwind v4 imports, keyframes, utilities
│   ├── page.tsx              # Homepage
│   └── [...routes]/
├── app/(payload)/            # Payload CMS admin UI
├── blocks/                   # Reusable content blocks
│   ├── BlockName/
│   │   ├── Component.tsx
│   │   └── config.ts
├── collections/              # Payload collections
├── components/               # Shared React components
│   ├── ui/                   # shadcn-style primitives (button, card, input, etc.)
│   ├── sections/             # Page section components (home-hero, metrics, etc.)
│   ├── Media/                # Image/video component wrapper
│   └── Logo/                 # SVG logo component
├── fields/                   # Reusable Payload field configs
├── Footer/                   # Footer server component + config + icons
├── Header/                   # Header server component + client component + config
├── heros/                    # Hero variant components
│   ├── HighImpact/
│   ├── MediumImpact/
│   ├── LowImpact/
│   ├── PostHero/
│   └── config.ts
├── globals/                  # Payload globals configs
│   ├── Theme/
│   │   ├── ColorPickerField.tsx
│   │   ├── cssGenerator.ts
│   │   ├── defaults.ts
│   │   ├── presets.ts
│   │   └── ThemePreviewPanel.tsx
│   ├── HomePage.ts
│   ├── Header.ts
│   └── Footer.ts
├── providers/                # React context providers
│   ├── Theme/
│   └── HeaderTheme/
├── utilities/                # Helper functions
├── payload.config.ts
└── next.config.ts
```

### Critical Files
| File | Purpose |
|------|---------|
| `app/(frontend)/layout.tsx` | Injects `generateThemeCSS()` into `<head>`, wraps with Providers |
| `app/(frontend)/globals.css` | Tailwind v4 entry, ALL keyframe animations, glass/gradient utilities |
| `globals/Theme/cssGenerator.ts` | Builds CSS variable blocks from CMS theme data |
| `globals/Theme/presets.ts` | Pre-built color palettes (light + dark) |
| `providers/Theme/index.tsx` | React Context for light/dark toggle |
| `heros/RenderHero.tsx` | Switchboard: maps `hero.type` to component |
| `blocks/RenderBlocks.tsx` | Switchboard: maps `block.blockType` to component |
| `Footer/Component.tsx` | Server component fetching footer global |
| `Header/Component.tsx` | Server component fetching header global |

## Rules for All Agents

### 1. Styling Rules
- **NEVER hardcode colors**. Always use theme variables via Tailwind classes (`bg-primary`, `text-secondary`, `border-surface-border`) or CSS `var(--token)`.
- Use `color-mix(in srgb, var(--token) X%, transparent)` for translucent overlays.
- Prefer `rounded-xl` for cards, `rounded-lg` for buttons, `rounded-2xl` for hero media.
- Use `container` class for max-width centering.
- Use `gap-6` or `gap-8` for grid gaps; `gap-3` or `gap-4` for inline flex gaps.

### 2. Animation Rules
- **Always** add `@media (prefers-reduced-motion: reduce)` overrides when creating new animations.
- Use the existing keyframe library in `globals.css`. Do not add new keyframes unless the motion is genuinely unique.
- Entrance animations should use `cubic-bezier(0.16, 1, 0.3, 1)` easing.
- Use `animate-fade-in-up` + `delay-N` for staggered content reveals.
- Use `IntersectionObserver` (not scroll events) to trigger scroll animations.
- Use `requestAnimationFrame` for number count-ups.

### 3. Component Rules
- **Server components by default**. Only add `'use client'` when using: browser APIs, React hooks, event handlers, or Context consumers.
- Fetch global data with `getCachedGlobal('slug', depth)` in server components.
- Co-locate block config and component: `blocks/Name/config.ts` + `blocks/Name/Component.tsx`.
- Export block config as a `Field` and component as a named React.FC.
- Use `React.FC<BlockProps>` typing with props imported from `@/payload-types`.

### 4. Payload CMS Rules
- Add `revalidate*` hook to all globals and collections that affect frontend rendering.
- Use `lexicalEditor` for rich text fields.
- Use `link()` and `linkGroup()` field helpers for all links.
- Set `admin: { group: '...' }` on globals for organized CMS nav.
- Use `upload` relation to `media` for images.
- Validate color inputs with regex: `/^#([0-9a-fA-F]{3,8})$/` or `rgba?(`.

### 5. Accessibility Rules
- All `<section>` elements need `aria-label` if no heading is visually present.
- All interactive elements need visible focus states (use `outline-ring/50` or `focus-visible:ring-2`).
- Images need `alt` text; decorative SVGs need `aria-hidden="true"`.
- Forms need `label` associations.
- Respect `prefers-reduced-motion`.

### 6. Performance Rules
- Use `next/image` with explicit `width`/`height` or `fill` + `sizes`.
- Mark above-fold images with `priority`.
- Use CSS `transform` and `opacity` for animations only.
- Inject theme CSS server-side; never fetch it client-side.
- Use `loading="lazy"` for iframes and below-fold images.

## How to Add a New Page Section

1. **Decide if it's a Block or a Section**
   - **Block**: Reusable across multiple pages, configured in CMS page layout. → Put in `blocks/NewBlock/`
   - **Section**: Used once on a specific page (e.g., homepage only). → Put in `components/sections/`

2. **Create the component**
   ```tsx
   // components/sections/new-section.tsx
   'use client' // if interactive

   import React from 'react'

   interface NewSectionProps {
     data?: { heading?: string }
   }

   export function NewSection({ data }: NewSectionProps) {
     return (
       <section className="py-12 lg:py-16 bg-background" aria-label="New Section">
         <div className="container">
           <h2 className="text-3xl font-bold tracking-tight text-foreground animate-fade-in-up">
             {data?.heading}
           </h2>
         </div>
       </section>
     )
   }
   ```

3. **Wire into page**
   - For sections: import directly in `page.tsx` and pass data from global.
   - For blocks: add `blockType` to `RenderBlocks.tsx` switchboard and to page collection `blocks` field array.

4. **Add animation hooks if scroll-triggered**
   ```tsx
   import { useInView } from './useInView' // existing hook
   const ref = useRef<HTMLElement>(null)
   const inView = useInView(ref, { threshold: 0.2 })
   ```

## How to Add a New Animation

1. Add `@keyframes` to `globals.css` in the "Enterprise Animation System" section.
2. Add `.animate-name` utility class next to the others.
3. Add the class to `@media (prefers-reduced-motion: reduce)` disable list.
4. Use the class in components with optional `delay-N` classes.

## How to Modify the Theme System

1. Edit `globals/Theme/presets.ts` to add/modify color presets.
2. Edit `globals/Theme/defaults.ts` to change fallback values.
3. Edit `globals/Theme.ts` to add/modify CMS fields.
4. Regenerate types with Payload if fields change.
5. Verify `cssGenerator.ts` maps the new fields correctly.

## How to Create a New Hero Variant

1. Create folder: `heros/NewVariant/index.tsx`
2. Export component accepting `Page['hero']` props.
3. Add to `heros/RenderHero.tsx` switchboard.
4. Add option to `heros/config.ts` select field.
5. If it changes header appearance, use `useHeaderTheme()` to set dark/light.

## Common Patterns

### Two-Column Layout with Text Left, Visual Right
```tsx
<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
  <div>{/* text content */}</div>
  <div className="hidden lg:flex justify-center">{/* visual */}</div>
</div>
```

### Translucent Card with Border
```tsx
<div className="rounded-xl p-5 bg-surface-elevated border border-surface-border">
```

### Gradient Border (Pseudo-element)
```tsx
<div className="gradient-border rounded-2xl">
  {/* content */}
</div>
```
Requires `.gradient-border` utility from `globals.css`.

### Icon in Circle
```tsx
<div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-4">
  <Icon className="h-7 w-7 text-primary" />
</div>
```

### CTA Button with Hover Shadow
```tsx
<Link
  href="/"
  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
  style={{ background: 'var(--secondary)', color: 'var(--secondary-foreground)' }}
  onMouseEnter={(e) => {
    e.currentTarget.style.boxShadow = '0 8px 30px -8px color-mix(in srgb, var(--secondary) 45%, transparent)'
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.boxShadow = 'none'
  }}
>
```

### Dot Pattern Background (SVG)
```tsx
<div className="absolute inset-0 pointer-events-none">
  <svg className="absolute top-6 right-6 w-32 h-32 opacity-7" viewBox="0 0 120 120">
    <defs>
      <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="var(--primary-foreground)" />
      </pattern>
    </defs>
    <rect width="120" height="120" fill="url(#dots)" />
  </svg>
</div>
```

### Scroll-Triggered Count-Up
```tsx
function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  const startTime = useRef<number | null>(null)

  useEffect(() => {
    if (!start) { startTime.current = null; return }
    let animationId: number
    const step = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp
      const progress = Math.min((timestamp - startTime.current) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) animationId = requestAnimationFrame(step)
    }
    animationId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationId)
  }, [target, duration, start])

  return count
}
```

## Debugging Tips
- If theme colors don't update after CMS change: check `revalidateTheme` hook and Next.js cache.
- If animations are janky: check for layout thrashing (animating width/height/top/left). Use transforms.
- If hydration mismatch: ensure `useMounted()` pattern for client-only content (see `home-hero.tsx`).
- If Payload types are stale: run `payload generate:types`.

## External Dependencies
- `tailwindcss` v4
- `tw-animate-css`
- `@tailwindcss/typography`
- `geist` (fonts)
- `lucide-react`
- `payload` v3
- `@payloadcms/richtext-lexical`
- `next` 16

## Color Palette for This Project (Recommended Starting Point)
Replace the reference corporate-blue with a palette suited to printing:

| Role | Hex | Notes |
|------|-----|-------|
| Primary | `#0a1628` | Deep ink navy — authoritative, professional |
| Secondary | `#c41e3a` | Press red / warm crimson — energy, print heritage |
| Accent | `#d4af37` | Gold foil — premium finish, spot color feel |
| Background | `#faf9f7` | Warm off-white — paper tone |
| Surface Elevated | `rgba(10,22,40,0.04)` | Subtle ink-tinted elevation |
| Text Muted | `#6b7280` | Warm gray — softer than pure slate |

Agents may adjust this palette as needed, but must maintain the **variable architecture** and **contrast ratios**.

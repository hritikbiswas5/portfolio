# Homepage Design Pass — Layout, Rhythm, and Motion

**Date:** 2026-07-02
**Scope:** Visual/UX refinement on existing homepage. No Sanity schemas, GROQ queries, or content data changes.
**Skills loaded:** industrial-brutalist-ui, impeccable, nextjs, verification-before-completion
**Reference docs:** DESIGN.md, PRODUCT.md, OPENCODE_GUIDELINES.md

---

## Plan Steps

### 1. Shared pattern — CornerBracketFrame component
- Create `components/ui/CornerBracketFrame.tsx` (client component)
- Four small L-shaped brackets (`top-left`, `top-right`, `bottom-left`, `bottom-right`)
- Absolute positioned, 1px, `--color-brand-accent`, `2px` offset from edges
- Animate from hidden (scale 0) to visible on `:hover` / `:focus-within`
- Respect `useReducedMotion()` — show brackets instantly with no transition
- Wraps children; applies to Technology tags, Current Focus cards, Project cards

### 2. Hero section (`HeroSection.tsx`)
- Make client component (add `'use client'`)
- Full viewport height: `min-h-screen`, content vertically centered
- Asymmetric grid: `grid-cols-[1.6fr_1fr]` instead of `grid-cols-2`
- Typed-text animation on `subtitle` line:
  - Characters appear sequentially via Framer Motion
  - Blinking mono cursor using `--color-brand-terminal`
  - Runs once on mount
  - `useReducedMotion()` — render full text instantly, no cursor
- Right column: stack items with 1px dividers between them (dense panel format)

### 3. Section rhythm (`Section.tsx` and homepage sections)
- Add spacing variants to `Section.tsx`: `primary` (py-24), `secondary` (py-16 or py-20)
- Default remains as-is
- Primary sections: Hero, ProjectGrid
- Secondary sections: FocusGrid, AboutSection, TechSnapshot, ContactSection
- Oversized mono index numbers (`01`, `02`, `03`...) as structural dividers between at least two section boundaries
  - Using `--color-brand-muted`, JetBrains Mono, no background, no border
  - Placed between section transitions in page composition (not data-driven)

### 4. About section (`AboutSection.tsx`)
- Replace `grid-cols-1 md:grid-cols-2` with explicit ratio: `grid-cols-1 md:grid-cols-[1.2fr_1fr]`
- Restyle preview text: `font-heading` (Space Grotesk), section-title scale (`text-2xl`+), uppercase, short statement treatment
- No content changes to Sanity field values

### 5. Tech Snapshot (`TechSnapshot.tsx`)
- Convert to client component
- Horizontal auto-scrolling marquee:
  - Duplicate tag list for seamless loop
  - Continuous `translateX` Framer Motion loop (or CSS animation)
  - Pause on hover/focus
  - `useReducedMotion()` — static wrapped list instead of marquee
- Apply `CornerBracketFrame` to each `TechnologyTag`
- Keep existing `[ TAG ]` mono format — no new fields, icons, descriptions

### 6. Apply corner-bracket pattern to existing components
- `FocusGrid.tsx`: wrap cards in `CornerBracketFrame`
- `ProjectCard.tsx`: wrap article in `CornerBracketFrame`

### 7. Navbar (`Navbar.tsx`)
- Wrap active route label in brackets: `[ PROJECTS ]` instead of `PROJECTS`
- Derive from existing active-state logic (`pathname === link.href`)
- Add bounce-on-hover (small y-axis spring, 2–3px) via Framer Motion `motion(Link)`
- Respect `useReducedMotion()` — no bounce

### 8. Verification
- `npm run lint`
- `npm run build`
- Confirm `useReducedMotion()` respected in every new animation
- Confirm no hardcoded hex colors or fonts introduced (only CSS custom property tokens)
- Confirm EN and DE routes both render correctly
- Confirm no Sanity schemas, GROQ queries, or messages touched

### Files to modify
1. `components/ui/TechnologyTag.tsx`
2. `components/ui/ProjectCard.tsx`
3. `components/ui/CornerBracketFrame.tsx` (new)
4. `components/sections/HeroSection.tsx`
5. `components/sections/AboutSection.tsx`
6. `components/sections/TechSnapshot.tsx`
7. `components/sections/FocusGrid.tsx`
8. `components/layout/Section.tsx`
9. `components/layout/Navbar.tsx`
10. `app/globals.css` (only if needed for marquee keyframes)

### Out of scope (DO NOT DO)
- Sanity schema changes
- New GROQ query fields
- Pixel/noise background effects
- Cursor-trail animations
- Full-screen hamburger overlay
- Horizontal auto-scroll for Selected Work
- Changes to colors, fonts, border-radius, or shadow values outside DESIGN.md tokens
- No hardcoded portfolio content in JSX

# DESIGN.md

Neo-Brutalist Cyber-Industrial, robotics-console variant. Dark only.
Tailwind v4 tokens live in `app/globals.css` (`:root`, mapped via `@theme inline`).
Read `PRODUCT.md` for audience, personality, and anti-references.

## Visual Direction

A dark engineering console with depth and deliberate brutalist character: precise,
technically credible, confident. It should feel like instrumentation for a robotics
engineer, not like a template or a cyberpunk mockup.

- Near-black backgrounds, white type, one blue accent.
- Structure comes from borders, blueprint linework, and typographic hierarchy.
- Depth comes from restrained ambient light, layered linework, and motion that carries
  meaning (telemetry, kinematics), never from ornament.
- Cards are grounded by a sharp edge and a faint shadow.
- Motion is mechanical and purposeful. One signature moment per page; everything else stays quiet.
- Still forbidden (see `PRODUCT.md`): glassmorphism, soft rounded cards, neon bloom, generic
  SaaS blobs, beige editorial defaults, visual noise that competes with content.

## Tokens

Use the `brand-*` utilities in components. Never hardcode hex values. The raw
`--color-*` variables in `:root` are source values. shadcn semantic tokens
(`bg-primary`, `bg-card`, etc.) map to the same palette and are fine inside
`components/ui`. Effects that need transparency (ambient light, spotlight, scan lines)
derive it from tokens with `color-mix(in srgb, var(--color-brand-accent) N%, transparent)`.
No new hex values.

| Token | Class | Value | Use |
|---|---|---|---|
| `--color-brand-bg` | `bg-brand-bg` | `#080808` | Page canvas |
| `--color-brand-surface` | `bg-brand-surface` | `#0F0F0F` | Cards, panels |
| `--color-brand-border` | `border-brand-border` | `#1E1E1E` | Borders, dividers |
| `--color-brand-text` | `text-brand-text` | `#F0F0F0` | Primary text |
| `--color-brand-muted` | `text-brand-muted` | `#555555` | Decorative only (see Accessibility) |
| `--color-brand-muted-readable` | `text-brand-muted-readable` | `#808080` | Muted text that carries meaning |
| `--color-brand-accent` | `text-brand-accent` | `#2D7EFF` | CTAs, active states, links, focus ring, linework, ambient light source |
| `--color-brand-accent-dim` | `text-brand-accent-dim` | `#1A4799` | Accent hover, secondary linework |
| `--color-brand-terminal` | `text-brand-terminal` | `#1bff80` | Static status indicators only |
| `--color-brand-danger` | `text-brand-danger` | `#FF3B00` | Easter eggs only |

| Token | Class | Font | Use |
|---|---|---|---|
| `--font-heading` | `font-heading` | archivo | Headings |
| `--font-sans` | `font-sans` | Inter | Body copy |
| `--font-mono` | `font-mono` | JetBrains Mono | Labels, tags, nav, metadata, telemetry readouts, code |

## Typography

- Display headings: archivo, uppercase, tight tracking. Hero: `clamp(4rem, 9vw, 12rem)`, weight 700 (archivo's maximum — never request or render 900). Section titles: `3rem`, weight 700.
- Body: Inter, sentence case, `leading-relaxed`.
- Mono: JetBrains Mono, uppercase, wide tracking. Only for section labels, tags, nav links, metadata strips, telemetry readouts, and code.
- Never mix display and body fonts in one element.

## Hard Constraints

The visual reviewer reports violations of this table as Critical.

| Constraint | Rule |
|---|---|
| Border width | Always `1px`. Includes SVG linework (use `vector-effect: non-scaling-stroke`). |
| Shadows | `0 2px 8px rgba(0,0,0,0.4)` on cards only. Nowhere else. |
| Gradients | Visible gradients only inside Ambient Light layers (see Signature Elements). Nowhere else. |
| Glow | None on text, borders, buttons, cards, or icons. No glow shadows, no text-shadow glow, including on the terminal green. Ambient Light layers are the only exception. |
| Colors | Tokens only. Transparency via `color-mix()` of a token. |
| Fonts | archivo, Inter, JetBrains Mono only. |
| Directional indicators | `→` only. Never `>>>`. |
| Animated properties | Looping animations animate `transform` and `opacity` only. |
| Reduced motion | Every animation has a `prefers-reduced-motion` fallback (see Motion). |

**What the gradient and glow rules mean:** outside Ambient Light, the viewer must not see
gradients or glow. CSS gradients, pseudo-elements, masks, and layered backgrounds remain
allowed as implementation techniques for subtle engineering textures (grids, scanlines,
hatching, noise) as long as the result reads as texture, not as a gradient or glow. Prefer
CSS rendering over extra DOM elements. The result must stay performant, accessible, and
maintainable.

## Preferences

Soft guidance. The visual reviewer reports deviations as Suggestions, never as Critical.

- **Corners:** keep them small, roughly 0–4px on cards, buttons, tags, and inputs. Avoid pills and large rounding, which read as generic SaaS (see `PRODUCT.md`).
- **Structure:** sections, nav, and dividers stay square.
- **Restraint:** if an effect does not communicate something about robotics, engineering, or system state, leave it out.

## Signature Elements

The elements that give the site its character. Each has strict rules so the result stays
disciplined. Status: **live** = in the codebase, **planned** = not yet built.

### Ambient light (live)
- Hero and footer only — both live. One component (`components/effects/AmbientLight.tsx`)
  serves both; the footer passes a lower `intensity`. 2–3 radial layers, light source is
  the accent token via `color-mix()`, max 25% opacity. No `filter: blur`; use soft
  gradient stops.
- Slow drift: `transform` only, 24–36s, `ease-in-out`, alternate. A faint static noise
  texture (about 4% opacity) keeps it from reading as a SaaS blob.
- `aria-hidden`, `pointer-events-none`, clipped inside its section, behind content.
- Text over it must still pass WCAG AA. Pauses when off-screen. Static under reduced motion.

### Robot arm (live)
- The hero's signature moment: an inline SVG Universal Robots–style planar cobot in
  blueprint style: 1px linework, outlined tubes with rounded ends, round joint caps with
  outer ring, inner circle and crosshair, a base pedestal with cylindrical shoulder
  housing, a two-finger gripper that stays vertical in world space, a fixed elbow-up pose
  (single inverse-kinematics branch), dashed reach arc, and mono readouts (`J1`, `J2`,
  `J3`) updated without React re-renders.
- Two-link inverse kinematics, targets clamped to reachable range, motion via Framer Motion
  motion values and springs.
- Desktop: tracks the pointer over the hero. Touch: tracks the finger on the arm container
  only (`touch-action: pan-y`, vertical scroll is never blocked). After about 1.5s without
  input, or when the pointer leaves, it runs a slow autonomous sweep. Pauses off-screen.
- Layout: at `lg+` the arm panel is the hero's sole framed element, occupying the right grid
  column (`lg:h-full`, top-aligned with the heading's cap line and bottom-aligned with the
  info block). Below `lg` it stacks under the info block, full-width, capped at
  `h-[280px] sm:h-[320px]`. The left column's info block is de-carded: plain text with a
  `1px` left border (`border-l border-brand-border`) and `max-w-[480px]`, no surface, no
  card shadow. It never overlaps the heading.
- Reduced motion: fixed pose, no tracking, no sweep. Decorative: `aria-hidden`.
- The panel's header strip carries a static terminal-green status dot and a decorative
  `[ KINEMATICS · LIVE ]` label (mono, `brand-muted-readable`, `aria-hidden`).

### Telemetry strip (live)
- Extends the metadata strip with a live `Europe/Berlin` clock and a scroll-progress readout.
- Stable placeholder until mounted (no hydration mismatch). Labels come from `messages/*.json`.

### Corner brackets (live)
- Corner marks on cards and sections, `1px`, tokens only. On hover they extend slightly
  (200ms, mechanical). Keep using the existing component; do not recreate it.

### Scroll-drawn lines (live)
- `1px` accent or accent-dim lines that draw with scroll progress (`pathLength` via
  `useScroll`), linking sections and running along the About timeline.
- The section-title divider (`components/ui/Divider.tsx` →
  `components/effects/SectionDivider.tsx`) draws left to right once on viewport
  entry: `scaleX` 0→1, 600ms, easeOut, origin left, accent-dim. Card-internal
  dividers opt out with `plain` and stay plain.
- Reduced motion: fully drawn, no animation.

### Card spotlight and scan sweep (live)
- Fine-pointer devices only. A faint cursor-following radial highlight (accent via
  `color-mix()`, max 8%) and a single `1px` scan line that crosses the card once on hover
  (600ms, linear). Card shadow and border do not change.

### Heading decode (live)
- One-time text "decode" on the hero heading at load, max 600ms, using the heading's own font.
  Characters resolve left to right from random uppercase letters and digits; each
  character cell is locked to its final rendered width, so the line never reflows.
- `components/effects/HeadingDecode.tsx`; the heading text still flows from Sanity
  through the existing page props.
- Final text is in the DOM from first render (SSR, SEO, screen readers); scramble characters
  are visual only. The decode plays once per browser session.
- Instant under reduced motion.

## Component Patterns

### Cards
`bg-brand-surface`, `1px` border (`brand-border`), small radius, card shadow, corner brackets.
Hover: translate `y: -2px`, plus the spotlight and scan sweep once built. No shadow change.

### Buttons
- **Primary:** transparent, `1px` accent border, accent text, fills solid on hover.
  JetBrains Mono, uppercase.
- **Secondary:** transparent, `1px` `brand-border`, primary text, border brightens on
  hover.

### Tags and badges
`NEXT.JS` format (plain text, no brackets). JetBrains Mono, uppercase, `1px` `brand-border`, `bg-brand-surface`,
`py-1 px-2`.

### Section labels
`[PROJECTS]` format, with no inner spaces. JetBrains Mono, uppercase, wide tracking, `brand-muted-readable`, no background, no border.
Appears above every section title.
Square brackets are reserved for section labels and must not be used on tags, card labels, or metadata.

### Metadata strip
`STATUS: AVAILABLE · LOC: DORTMUND, DE`, plus the live clock and scroll readout once
built. JetBrains Mono, uppercase, `brand-muted-readable`, `1px` border top and bottom,
separator ` · `. Used in the hero.

### Navigation
Transparent at the top, `bg-brand-bg` with a `1px` bottom border after scroll
(instant transition). Links in JetBrains Mono, uppercase, `brand-muted-readable` at rest. Active link in accent.

### Footer
Three zones. Left: copyright in mono, muted. Centre: footerText in mono, muted,
centred. Right: social links (GitHub, LinkedIn), right-aligned. Stacked in a
single column on mobile. `1px` top border only. The footer carries no nav links
until the Projects and About pages exist; nav links return to the footer once
they do. Ambient light may sit behind it once built.

## Layout

Page shell: `bg-brand-bg min-h-screen`, content in `mx-auto max-w-[1440px] px-6`.

Section pattern:

    1px border-top
      [ LABEL ]
      SECTION TITLE
      1px divider
      content
    1px border-bottom

Spacing: `py-24` desktop, `py-14` mobile. Card gap: `gap-6`.

The Contact section centers its label, title and divider as the closing call to action; this is the only centered section.

### Case study rows

Project detail pages lay out their content as a stack of scannable rows instead
of full-width sections. Each row is `1px` border-top, title left in 4 columns
and content right in 8 (`md:grid-cols-12`), stacked single-column below `md`.
Row titles are archivo, uppercase, weight 700, `1.75rem` at `md` and up
(long German titles wrap cleanly in the narrow column). The hero media block
(the first gallery item, contained at its native size) replaces the cover image
on detail pages; the cover image stays for project cards and SEO, and media is
never rendered wider than its native size.

## Motion

- Section entry: `whileInView`, opacity 0→1, y 20→0, `0.4s` easeOut, once.
- Card hover: `y: -2px`, `200ms`. Button hover: background fill, `150ms`.
- **Motion budget:** one signature moment per page (the hero arm on the homepage). Everything
  else is quiet entry, hover, and scroll-linked behavior.
- **Allowed loops:** ambient light drift, arm idle sweep, telemetry clock tick, and
  content-carrying marquees (tech lists, logo strips; these also pause on hover and focus).
  No other looping animation.
- **Every loop** must pause when off-screen (`useInView` / IntersectionObserver), animate only
  `transform` and `opacity`, and be disabled or replaced by a static state under
  `prefers-reduced-motion`.
- Always honor `useReducedMotion()`: render instantly when true.
- Feel: mechanical, slow, deliberate, system-like. Avoid bouncing, elastic, decorative
  floating, and heavy parallax.

## Accessibility

- Focus ring: `1px solid` accent, `outline-offset: 2px`, on every interactive element.
- `brand-text` on `brand-bg` and `brand-surface` passes WCAG AA, including over ambient light.
  Verify contrast wherever text sits above an ambient layer.
- `brand-muted` is decorative only. Never use it as the sole carrier of meaning. Use
  `brand-muted-readable` for text that matters — including navigation links, section labels,
  and meaningful secondary text.
- Purely decorative effects (ambient light, robot arm, scroll lines, spotlights) are `aria-hidden`
  and never carry information that is not available elsewhere on the page.
- Touch interaction must never block vertical scrolling.
- All images have descriptive `alt`. All buttons have a visible label or `aria-label`.
- `prefers-reduced-motion` is respected everywhere.
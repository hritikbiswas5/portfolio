# DESIGN.md

Neo-Brutalist Cyber-Industrial. Dark only.
Tailwind v4 tokens live in `app/globals.css` (`:root`, mapped via `@theme inline`).
Read `PRODUCT.md` for audience, personality, and anti-references.

## Visual Direction

A dark engineering surface with deliberate brutalist character: precise, technically
credible, confident. Not aggressive, not cluttered.

- Near-black backgrounds, white type, one blue accent.
- Structure comes from borders and typographic hierarchy, not decoration.
- Cards are grounded by a sharp edge and a faint shadow.
- Motion is subtle and functional.

## Tokens

Use the `brand-*` utilities in components. Never hardcode hex values. The raw
`--color-*` variables in `:root` are source values. shadcn semantic tokens
(`bg-primary`, `bg-card`, etc.) map to the same palette and are fine inside
`components/ui`.

| Token | Class | Value | Use |
|---|---|---|---|
| `--color-brand-bg` | `bg-brand-bg` | `#080808` | Page canvas |
| `--color-brand-surface` | `bg-brand-surface` | `#0F0F0F` | Cards, panels |
| `--color-brand-border` | `border-brand-border` | `#1E1E1E` | Borders, dividers |
| `--color-brand-text` | `text-brand-text` | `#F0F0F0` | Primary text |
| `--color-brand-muted` | `text-brand-muted` | `#555555` | Decorative only (see Accessibility) |
| `--color-brand-muted-readable` | `text-brand-muted-readable` | `#808080` | Muted text that carries meaning |
| `--color-brand-accent` | `text-brand-accent` | `#2D7EFF` | CTAs, active states, links, focus ring |
| `--color-brand-accent-dim` | `text-brand-accent-dim` | `#1A4799` | Accent hover |
| `--color-brand-terminal` | `text-brand-terminal` | `#1bff80` | Static status indicators only |
| `--color-brand-danger` | `text-brand-danger` | `#FF3B00` | Easter eggs only |

| Token | Class | Font | Use |
|---|---|---|---|
| `--font-heading` | `font-heading` | Space Grotesk | Headings |
| `--font-sans` | `font-sans` | Inter | Body copy |
| `--font-mono` | `font-mono` | JetBrains Mono | Labels, tags, nav, metadata, code |

## Typography

- Display headings: Space Grotesk, uppercase, tight tracking. Hero: `clamp(4rem, 9vw, 12rem)`, weight 700 (Space Grotesk's maximum — never request or render 900). Section titles: `3rem`, weight 700.
- Body: Inter, sentence case, `leading-relaxed`.
- Mono: JetBrains Mono, uppercase, wide tracking. Only for section labels, tags, nav links, metadata strips, and code.
- Never mix display and body fonts in one element.

## Hard Constraints

The visual reviewer reports violations of this table as Critical.

| Constraint | Rule |
|---|---|
| Border width | Always `1px`. |
| Shadows | `0 2px 8px rgba(0,0,0,0.4)` on cards only. Nowhere else. |
| Visible gradients | None. |
| Glow | None. No glow shadows, no text-shadow glow, including on the terminal green. |
| Colors | Tokens only. |
| Fonts | Space Grotesk, Inter, JetBrains Mono only. |
| Directional indicators | `→` only. Never `>>>`. |

**What the gradient and glow rules mean:** the viewer must not see gradients or glow.
CSS gradients, pseudo-elements, masks, and layered backgrounds are allowed as
implementation techniques for subtle engineering textures (grids, scanlines, hatching)
as long as the result reads as texture, not as a gradient or glow. Prefer CSS rendering
over extra DOM elements. The result must stay performant, accessible, and maintainable.

## Preferences

Soft guidance. The visual reviewer reports deviations as Suggestions, never as Critical.

- **Corners:** keep them small, roughly 0–4px on cards, buttons, tags, and inputs. Avoid pills and large rounding, which read as generic SaaS (see `PRODUCT.md`).
- **Structure:** sections, nav, and dividers stay square.

## Component Patterns

### Cards
`bg-brand-surface`, `1px` border (`brand-border`), small radius, card shadow.
Hover: translate `y: -2px` only. No shadow change.

### Buttons
- **Primary:** transparent, `1px` accent border, accent text, fills solid on hover.
  JetBrains Mono, uppercase.
- **Secondary:** transparent, `1px` `brand-border`, primary text, border brightens on
  hover.

### Tags and badges
`[ REACT ]` format. JetBrains Mono, uppercase, `1px` `brand-border`, `bg-brand-surface`,
`py-1 px-2`.

### Section labels
`[ PROJECTS ]` format. JetBrains Mono, uppercase, `brand-muted-readable`, no background, no border.
Appears above every section title.

### Metadata strip
`[ STATUS: AVAILABLE ] · [ LOC: DORTMUND, DE ]`. JetBrains Mono, uppercase, `brand-muted-readable`,
`1px` border top and bottom, separator ` · `. Used in the hero.

### Navigation
Transparent at the top, `bg-brand-bg` with a `1px` bottom border after scroll
(instant transition). Links in JetBrains Mono, uppercase, `brand-muted-readable` at rest. Active link in accent.

### Footer
Three zones. Left: copyright in mono, muted. Centre: footerText in mono, muted,
centred. Right: social links (GitHub, LinkedIn), right-aligned. Stacked in a
single column on mobile. `1px` top border only. The footer carries no nav links
until the Projects and About pages exist; nav links return to the footer once
they do.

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

## Motion

- Section entry: `whileInView`, opacity 0→1, y 20→0, `0.4s` easeOut, once.
- Card hover: `y: -2px`, `200ms`. Button hover: background fill, `150ms`.
- Always honor `useReducedMotion()`: render instantly when true.
- No looping animation, except continuous marquee/scroll for content-carrying
  elements (tech lists, logo strips). These pause on hover and focus and are disabled
  under `prefers-reduced-motion`.
- Feel: mechanical, slow, deliberate, system-like. Avoid bouncing, elastic, floating,
  decorative animation, and heavy parallax.

## Accessibility

- Focus ring: `1px solid` accent, `outline-offset: 2px`, on every interactive element.
- `brand-text` on `brand-bg` and `brand-surface` passes WCAG AA.
- `brand-muted` is decorative only. Never use it as the sole carrier of meaning. Use
  `brand-muted-readable` for text that matters — including navigation links, section labels,
  and meaningful secondary text.
- All images have descriptive `alt`. All buttons have a visible label or `aria-label`.
- `prefers-reduced-motion` is respected everywhere.
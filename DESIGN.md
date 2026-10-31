# DESIGN.md

> **Portfolio:** Hritik Biswas — Personal Portfolio
> **Aesthetic:** Neo-Brutalist Cyber-Industrial
> **Mode:** Dark only

---

## Stack

- **Framework:** Next.js 16 App Router + React
- **Styling:** Tailwind CSS v4 via `@theme inline` in `app/globals.css`
- **Components:** shadcn/ui primitives in `components/ui`, visually overridden
- **Fonts:** Space Grotesk for display, Inter for body, JetBrains Mono for labels and code
- **Utilities:** `cn()` from `@/lib/utils`

---

## Visual Direction

The portfolio is a clean dark engineering surface with deliberate brutalist character.
It should feel precise, technically credible, and confident — not aggressive or cluttered.

- Use near-black backgrounds, white typography, and a single blue accent
- Structure is communicated through borders and typographic hierarchy, not decoration
- Cards feel grounded with a faint shadow and a sharp edge
- Motion is subtle and functional — it never performs
- Avoid gradients, glow effects, rounded corners beyond 2px, and anything that reads as generic SaaS

Reference: [Devolio](https://devolio.framer.website) — studied for hero scale,
project card layout, editorial detail pages, and footer structure

---

## Tokens

All tokens live in `app/globals.css` under `:root` and are mapped to Tailwind via `@theme inline` with a `brand-` prefix.

| Token | Tailwind Class | Value | Usage |
|---|---|---|---|
| `--color-brand-bg` | `bg-brand-bg` | `#080808` | Page canvas |
| `--color-brand-surface` | `bg-brand-surface` | `#0F0F0F` | Cards and panels |
| `--color-brand-border` | `border-brand-border` | `#1E1E1E` | All borders and dividers |
| `--color-brand-text` | `text-brand-text` | `#F0F0F0` | Primary text |
| `--color-brand-muted` | `text-brand-muted` | `#555555` | Labels, metadata, secondary copy |
| `--color-brand-muted-readable` | `text-brand-muted-readable` | `#808080` | Meaningful muted informational text |
| `--color-brand-accent` | `text-brand-accent` | `#2D7EFF` | CTAs, active states, links |
| `--color-brand-accent-dim` | `text-brand-accent-dim` | `#1A4799` | Accent hover state |
| `--color-brand-terminal` | `text-brand-terminal` | `#1bff80` | Scanlines, cursor blink, glitch effects, status indicators only |
| `--color-brand-danger` | `text-brand-danger` | `#FF3B00` | Easter eggs only |

Font tokens:

| Token | Tailwind Class | Font | Usage |
|---|---|---|---|
| `--font-heading` | `font-heading` | Space Grotesk | All headings |
| `--font-sans` | `font-sans` | Inter | Body copy, descriptions, labels |
| `--font-mono` | `font-mono` | JetBrains Mono | Tags, metadata, nav, code |
---

## Typography

- Display headings: Space Grotesk, uppercase, tight tracking
- Body copy: Inter, sentence case, `leading-relaxed`
- Mono elements: JetBrains Mono, uppercase, wide tracking — used only for
  section labels, technology tags, navigation links, metadata strips, and code blocks
- Hero heading scale: `clamp(4rem, 9vw, 12rem)`, weight 900
- Section titles: `2rem`, weight 700
- Never mix display and body fonts in the same element

---

## Hard Constraints

| Constraint | Rule |
|---|---|
| Border radius | `2px` on cards, buttons, tags, inputs — `0px` on everything structural |
| Shadows | `0 2px 8px rgba(0,0,0,0.4)` on cards only — nothing else |
| Gradients | None |
| Glow effects | None |
| Border width | Always `1px` — never thicker |
| Colors | Tokens only — no hardcoded hex in components |
| Fonts | Space Grotesk, Inter, JetBrains Mono only |
| Directional indicators | Always `→` — never `>>>` |

---

## Component Patterns

### Cards

- Background: `--color-surface`
- Border: `1px solid --color-border`
- Border radius: `2px`
- Shadow: `0 2px 8px rgba(0,0,0,0.4)`
- Hover: `y: -2px` translate only, no shadow change

### Buttons

Primary: transparent background, `1px solid --color-accent`, accent text,
fills solid on hover, JetBrains Mono uppercase, `2px` radius

Secondary: transparent background, `1px solid --color-border`, primary text,
border brightens on hover, `2px` radius

### Tags and Badges

`[ REACT ]` format — JetBrains Mono, uppercase, `1px solid --color-border`,
`--color-surface` background, `2px` radius, `py-1 px-2`

### Section Labels

`[ PROJECTS ]` format — JetBrains Mono, uppercase, muted color,
no background, no border, appears above every section title

### Metadata Strip

```
[ STATUS: AVAILABLE ] · [ LOC: DORTMUND, DE ]
```

JetBrains Mono, uppercase, muted, `1px` border top and bottom,
separator is ` · ` — used in the hero section

### Navigation

Transparent at top, `--color-bg` background after scroll with `1px` bottom border.
Links in JetBrains Mono, uppercase, muted, active link in accent color.
Transition from transparent to solid is instant.

### Footer

Two columns — left is name and copyright in mono muted, right is nav links
in mono uppercase muted with hover to primary text. Top `1px` border only.

---

## Layout

```tsx
<main className="bg-bg min-h-screen">
  <div className="mx-auto max-w-[1440px] px-6">
```

Sections use a consistent pattern:

```
1px border-top
  [ LABEL ]
  SECTION TITLE
  1px divider
  content
1px border-bottom
```

Spacing: `py-24` desktop, `py-14` mobile. Card gaps: `gap-6`.

---

## Motion

- Section entry: `whileInView`, `opacity 0→1`, `y 20→0`, `0.4s easeOut`, runs once
- Card hover: `y: -2px`, `200ms`
- Button hover: background fill, `150ms`
- Always check `useReducedMotion()` — render instantly when true
- No looping animations anywhere except continuous scroll/marquee effects
  for content-carrying elements (e.g. tech lists, logo strips). These must
  pause on hover/focus and be disabled under `prefers-reduced-motion`.

Motion should feel mechanical rather than playful.

Preferred:
- slow
- deliberate
- engineering-inspired
- subtle
- system-like

Avoid:
- bouncing
- elastic
- floating
- decorative animation
- excessive parallax

---

## Accessibility  

- Focus ring: `outline: 1px solid #2D7EFF`, `outline-offset: 2px` on all interactive elements
- `#F0F0F0` on `#080808` and `#0F0F0F` both pass WCAG AA
- `--color-muted` is decorative only — never the sole carrier of meaning
- All images have descriptive `alt` text
- All buttons have visible labels or `aria-label`
- `prefers-reduced-motion` respected on all animations

## Implementation vs Visual Constraints

The design rules describe the intended visual outcome, not the implementation technique.

Implementation details are flexible provided the final appearance remains consistent with the design philosophy.

Examples:

- CSS gradients may be used to render subtle engineering grids or layered background textures.
- Pseudo-elements may generate decorative textures or overlays.
- CSS masks may create subtle engineering-inspired effects.
- Multiple layered CSS backgrounds are encouraged when they improve performance or maintainability.
- Prefer CSS-based rendering over additional DOM elements where practical.

The implementation must remain:
- Performant
- Accessible
- Maintainable
- Consistent with the Neo-Brutalist Cyber-Industrial aesthetic
# DESIGN.md

> **Portfolio:** Hritik Biswas — Personal Portfolio
> **Aesthetic:** Neo-Brutalist Cyber-Industrial
> **Mode:** Dark only — no light mode, no system preference override

> **Related Documents:**
> - `ARCHITECTURE.md` — Token definitions, font configuration, design constraints
> - `PORTFOLIO_PLAN.md` — Design philosophy and core rules

---

## 1. Design Philosophy

The visual system is a **Tactical Telemetry / CRT Terminal** aesthetic. Interfaces should feel like engineering readouts — precise, data-dense, and deliberately raw. No polish for polish's sake. Structure is communicated through borders, grid alignment, and typographic hierarchy, not decoration.

Every design decision must pass this test: does it look like a piece of engineering documentation, or does it look like a SaaS landing page? If the latter, reject it.

---

## 2. Stack

- **Framework:** Next.js 16 App Router + React (JavaScript)
- **Styling:** Tailwind CSS v4 via CSS custom properties in `app/globals.css`
- **Icons:** Lucide React
- **Fonts:** Loaded via `next/font/google` in `lib/fonts.js`, applied as CSS variables
- **Animation:** Framer Motion — `'use client'` components only
- **Utilities:** Standard Tailwind utilities only; no arbitrary values for tokens

---

## 3. Color Tokens

All tokens are defined as CSS custom properties in `app/globals.css` and mapped to Tailwind via `@theme inline`. No hardcoded hex values in component JSX — always reference tokens.

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `#080808` | Page canvas |
| `--color-surface` | `#0F0F0F` | Card and panel backgrounds |
| `--color-border` | `#1E1E1E` | All structural dividers and outlines |
| `--color-text` | `#F0F0F0` | Primary body and heading text |
| `--color-muted` | `#555555` | Metadata, labels, secondary copy |
| `--color-accent` | `#2D7EFF` | Primary accent — links, CTAs, active states |
| `--color-accent-dim` | `#1A4799` | Hover state for accent elements |
| `--color-danger` | `#FF3B00` | Easter eggs only — do not use elsewhere |

### Usage Rules

- `--color-bg` is the page background. Never use it on a card.
- `--color-surface` is for cards, panels, and raised elements.
- `--color-border` is the only border color. Apply as `1px solid`.
- `--color-accent` is used sparingly — primary CTAs, active nav states, and interactive link color only.
- `--color-danger` is reserved for easter eggs. Never use for errors, validation, or UI feedback.

---

## 4. Typography

Fonts are configured in `lib/fonts.js` using `next/font/google` and exposed as CSS variables.

| Variable | Font | Weights | Role |
|---|---|---|---|
| `--font-display` | Space Grotesk | 700, 800, 900 | All headings and display text |
| `--font-body` | Inter | 400, 500 | Body copy, UI labels, descriptions |
| `--font-mono` | JetBrains Mono | 400, 500 | Tags, metadata, nav items, ASCII elements |

### Type Scale

| Name | Size | Font | Weight | Letter-spacing | Line-height | Usage |
|---|---|---|---|---|---|---|
| `display-xl` | `clamp(4rem, 9vw, 12rem)` | Space Grotesk | 900 | `-0.05em` | `0.88` | Hero headings |
| `display-lg` | `clamp(2.5rem, 5vw, 6rem)` | Space Grotesk | 800 | `-0.04em` | `0.90` | Section hero headings |
| `display-md` | `2rem` | Space Grotesk | 700 | `-0.03em` | `0.95` | Section titles |
| `display-sm` | `1.25rem` | Space Grotesk | 700 | `-0.02em` | `1.1` | Card titles |
| `body-lg` | `1.125rem` | Inter | 400 | `0` | `1.6` | Lead paragraphs |
| `body` | `1rem` | Inter | 400 | `0` | `1.6` | Default body copy |
| `body-sm` | `0.875rem` | Inter | 400 | `0` | `1.5` | Secondary descriptions |
| `mono-sm` | `0.75rem` | JetBrains Mono | 400 | `0.08em` | `1.4` | Tags, badges, nav |
| `mono-xs` | `0.6875rem` | JetBrains Mono | 400 | `0.1em` | `1.4` | Metadata strips |

### Typography Rules

- All display text is **uppercase**.
- Body text is **sentence case**.
- Mono elements (tags, labels, status indicators) are **uppercase**.
- Never mix display and body fonts within the same element.
- JetBrains Mono is used **only** for: navigation items, technology tags, status badges, metadata strips, ASCII decorative elements, and code blocks.

---

## 5. Hard Constraints

These are non-negotiable. Any violation is a design error.

| Constraint | Rule |
|---|---|
| Border radius | `0px` everywhere. No exceptions. |
| Shadows | None. No `box-shadow`, no `drop-shadow`. |
| Gradients | None. No `background-gradient`, no `linear-gradient`, no `radial-gradient`. |
| Glow effects | None. No `text-shadow`, no CSS glow filters. |
| Structure | Defined by `1px solid #1E1E1E` borders only — never by spacing alone. |
| Colors | Only the approved token set. No arbitrary hex values in components. |
| Fonts | Only Space Grotesk, Inter, and JetBrains Mono. |

---

## 6. Layout System

### Grid

- **Container max-width:** `1440px`
- **Column system:** 12-column CSS grid, consistent column gaps
- **Section dividers:** `1px solid #1E1E1E` horizontal rules — not margin alone
- Elements snap to grid tracks; no floated or absolutely positioned structural elements

### Section Structure

Every page section follows this pattern:

```
┌────────────────────────────────────────────────────────────┐  ← 1px border-top (#1E1E1E)
│  [ SECTION LABEL ]          Section Header                  │
│  ──────────────────────────────────────────────────────    │
│  Content                                                    │
└────────────────────────────────────────────────────────────┘  ← 1px border-bottom (#1E1E1E)
```

Section labels use JetBrains Mono, uppercase, muted color, with ASCII bracket framing: `[ LABEL ]`.

### Spacing Scale

All spacing uses Tailwind's default scale. No custom spacing tokens.

| Usage | Value |
|---|---|
| Section vertical padding | `py-16` (desktop), `py-10` (mobile) |
| Card internal padding | `p-6` (desktop), `p-4` (mobile) |
| Component gap | `gap-6` standard, `gap-4` compact |
| Metadata strip padding | `py-3 px-4` |

---

## 7. Component Patterns

### Cards

```
┌──────────────────────────────────┐  ← 1px solid #1E1E1E
│  [cover image area — 16:9]       │
├──────────────────────────────────┤  ← 1px solid #1E1E1E
│  PROJECT TITLE                   │  ← Space Grotesk, bold
│  Short description in Inter      │  ← color: #555555
│  [ REACT ] [ ROS2 ] [ PYTHON ]   │  ← JetBrains Mono tags
│  [ COMPLETED ]          >>> Link │
└──────────────────────────────────┘
```

- Background: `#0F0F0F`
- Border: `1px solid #1E1E1E`
- Border radius: `0px`
- No shadows

### Technology Tags / Badges

```
[ TAG-NAME ]
```

- Font: JetBrains Mono, uppercase, `0.75rem`, `letter-spacing: 0.08em`
- Border: `1px solid #1E1E1E`
- Background: `#0F0F0F`
- Padding: `py-1 px-2`
- Border radius: `0px`

### Buttons

**Primary (accent):**
```
[ VIEW PROJECTS >>> ]
```
- Background: `transparent`
- Border: `1px solid #2D7EFF`
- Color: `#2D7EFF`
- Font: JetBrains Mono, uppercase
- Hover: background `#2D7EFF`, color `#080808`
- Border radius: `0px`

**Secondary (muted):**
- Border: `1px solid #1E1E1E`
- Color: `#F0F0F0`
- Hover: border-color `#F0F0F0`

### Navigation

- Background: transparent
- Bottom border: `1px solid #1E1E1E`
- Name/logo: JetBrains Mono, uppercase, `#555555`
- Nav links: JetBrains Mono, uppercase, `#555555`, hover color `#F0F0F0`
- Active link: `#2D7EFF`
- Language switcher: JetBrains Mono, uppercase — `[ EN / DE ]`

### Metadata Strips

Terminal-style data readouts. Used in hero and section headers.

```
[ STATUS: AVAILABLE FOR WORK ] · [ LOC: DORTMUND, DE ] · [ REV 1.0 ]
```

- Font: JetBrains Mono, uppercase, `0.6875rem`, `letter-spacing: 0.1em`
- Color: `#555555`
- Separator: ` · ` (middle dot with spaces)
- Border: `1px solid #1E1E1E` top and bottom, full-width

### Section Headers

```
[ SECTION-ID ]
SECTION TITLE IN DISPLAY TYPE
──────────────────────────────
Optional description in Inter, muted.
```

- Label: JetBrains Mono, `#555555`
- Title: Space Grotesk, `display-md` or `display-lg`
- Rule: `1px solid #1E1E1E`, full-width
- Description: Inter, `#555555`

### ASCII Decorative Elements

Encouraged throughout. Examples:

- `[ LABEL ]` — bracket framing for section identifiers
- `>>>` — directional indicator on links and CTAs
- `——` — horizontal rule alternative
- `//` — comment-style annotation prefix
- `→` — inline navigation arrows

---

## 8. Interaction & Motion

### Principles

- Motion supports the interface — it does not perform.
- Every animation has a functional justification.
- No looping animations on the page.
- No dramatic transforms.

### Patterns

| Interaction | Animation |
|---|---|
| Page section entry | `whileInView` — `y: 20 → 0`, `opacity: 0 → 1`, `duration: 0.4s` |
| Card hover | `y: -2px` translate only — no shadow added |
| Button hover | Background fill transition, `duration: 0.15s` |
| Language switch | Instant — no transition |
| Navbar scroll | Transparent → `background: #080808` with `1px` bottom border |

### Reduced Motion

Always respect `prefers-reduced-motion`. Wrap all Framer Motion variants with a reduced-motion check and provide instant alternatives.

---

## 9. Page-Specific Patterns

### Hero Section

Two-column grid on desktop. Single column on mobile.

```
┌──────────────────────┬─────────────────────┐
│                      │  SUBHEADING         │
│  HERO HEADING        │  ─────────────────  │
│  (DISPLAY-XL)        │  Description text   │
│                      │  in Inter body.     │
│                      │                     │
│                      │  [ CTA BUTTON >>> ] │
└──────────────────────┴─────────────────────┘
│ [ STATUS: AVAILABLE ] · [ LOC: DORTMUND ] · [ REV 1.0 ] │
└──────────────────────────────────────────────────────────┘
```

- Left column: fluid display heading, `clamp(4rem, 9vw, 12rem)`, uppercase, tight tracking
- Right column: stacked — subheading in Space Grotesk `display-sm`, description in Inter `body`, CTA button
- Metadata strip: full-width, `1px` borders top and bottom

### Current Focus Section

Three cells in a horizontal row. Each cell has `1px` borders on all sides.

```
┌───────────────┬───────────────┬───────────────┐
│ [ BUILDING ]  │ [ LEARNING ]  │ [ LOOKING FOR ]│
│               │               │                │
│  Value text   │  Value text   │  Value text    │
│  in Inter     │  in Inter     │  in Inter      │
└───────────────┴───────────────┴───────────────┘
```

Feels like a terminal status readout. Labels in JetBrains Mono, values in Inter.

### Project Cards Grid

Two-column on desktop, single column on mobile. Cards are equal height within each row.

### Technical Snapshot

Dense rectangular tag cloud. All tags are `[ TAG-NAME ]` formatted, rectangular, `1px` bordered. No rounded pills.

### Footer

```
┌──────────────────────────────────────────────────────────┐  ← 1px border-top
│ © 2025 HRITIK BISWAS              GITHUB · LINKEDIN      │
└──────────────────────────────────────────────────────────┘
```

Left: JetBrains Mono, `#555555`. Right: JetBrains Mono, uppercase, `#555555`, hover `#F0F0F0`.

---

## 10. Accessibility

- Visible focus rings on all interactive elements: `outline: 1px solid #2D7EFF`, `outline-offset: 2px`
- Color contrast: `#F0F0F0` on `#080808` passes WCAG AA
- Color contrast: `#F0F0F0` on `#0F0F0F` passes WCAG AA
- `#555555` on `#080808` is decorative/metadata only — never used for primary readable copy
- All images have descriptive `alt` text
- All buttons have visible text labels — no icon-only buttons without `aria-label`
- `prefers-reduced-motion` respected on all animations

---

## 11. Globals Setup

`app/globals.css` structure:

```css
@import "tailwindcss";

@theme inline {
  --color-bg: #080808;
  --color-surface: #0F0F0F;
  --color-border: #1E1E1E;
  --color-text: #F0F0F0;
  --color-muted: #555555;
  --color-accent: #2D7EFF;
  --color-accent-dim: #1A4799;
  --color-danger: #FF3B00;

  --font-display: var(--font-space-grotesk);
  --font-body: var(--font-inter);
  --font-mono: var(--font-jetbrains-mono);
}

/* Base resets */
* {
  box-sizing: border-box;
  border-radius: 0;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  text-transform: uppercase;
  letter-spacing: -0.03em;
}
```

---

## 12. Anti-Patterns

These patterns must never appear in this codebase.

| Anti-Pattern | Why |
|---|---|
| `rounded-*` any value | Violates hard border-radius constraint |
| `shadow-*` any value | Violates no-shadow constraint |
| `bg-gradient-*` or `gradient` anything | Violates no-gradient constraint |
| Hardcoded hex in JSX | Tokens are the source of truth |
| Rounded badge or pill shapes | Tags are rectangular only |
| `border-2` or thicker borders | All borders are `1px` |
| Any font outside the approved set | Design system violation |
| Decorative dividers using margin/padding alone | Structure is defined by borders |
| Color contrast below WCAG AA for readable text | Accessibility violation |
| Looping animations | Violates motion principles |

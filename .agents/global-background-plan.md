Phased Implementation Plan: Global Background System (Updated)

Context decisions from reviewed docs

- This portfolio is a brand surface; the background must strengthen identity without competing with content.
- Architecture favors Server Components and minimal client JS (ARCHITECTURE.md).
- Styling uses Tailwind v4 + tokens in `app/globals.css` (DESIGN.md).
- Pages render from `app/[locale]/layout.tsx` which owns `<html>` and `<body>`.
- Visual constraints: dark-only, Neo-Brutalist Cyber-Industrial. No glow, neon, radial hero gradients, colorful gradients, or sci-fi styling.
- Update: subtle CSS gradients (including repeating-linear-gradient) are permitted as an implementation technique when they are the most performant solution (e.g., CAD grid). Flashy or colorful gradients remain forbidden.

---

Phase 1 — Architectural placement and background contract (revised)

Goal

Render a single GlobalBackground once per page/locale. Keep rendering hierarchy minimal.

Files involved

- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css
- app/[locale]/layout.tsx

Architectural decisions

- GlobalBackground is a Server Component (no 'use client').
- Render GlobalBackground once inside `<body>` early, before page content.
- Do NOT add an app-shell wrapper unless a concrete need arises — keep layout simple.
- Use semantic z-index tokens to ensure page content stacks above the background.
- The background is decorative only: `aria-hidden="true"`, `pointer-events: none`, `position: fixed; inset: 0`.

Rendering hierarchy (minimal)

html
  body
    GlobalBackground (fixed, pointer-events:none)
    Page content (NextIntlClientProvider → Navbar → main → Footer)

Risks

- If GlobalBackground is placed inside a transformed ancestor it may not behave as fixed; avoid transforms on the body/ancestors.
- If content stacking is not managed via semantic tokens, ad-hoc z-indexes may introduce regressions.

Validation

- Confirm GlobalBackground renders on all locales and routes and only once per page.
- Confirm no wrapper abstraction was introduced unnecessarily.

---

Phase 2 — Component responsibility and internal structure (revised)

Goal

Produce a static, server-rendered global background implemented with CSS-first techniques.

Files involved

- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css

Architectural decisions

- Keep the component focused and content-agnostic.
- Implementation technique preference (performance-first):
  1. CSS backgrounds (multiple layered `background-image` values, `repeating-linear-gradient`, `linear-gradient`).
  2. CSS pseudo-elements (`::before`, `::after`) for additional layers or registration marks.
  3. CSS masks for clipping if genuinely helpful (monochrome masks only).
  4. Minimal DOM elements only if CSS cannot achieve the effect.
- Use CSS variables for grid spacing, opacity, and line color so the system is theme-aware.
- CAD grid: prefer `repeating-linear-gradient` layers to draw minor and major grid lines with separate opacity and spacing variables.
- Noise/texture: implement via extremely subtle layered gradients and masks rather than many DOM nodes or bitmap textures.

Accessibility

- `aria-hidden="true"` on root wrapper.
- No interactive or focusable elements inside the background.
- The background must never be relied on for conveying information.

Risks & Trade-offs

- Layered gradients are more performant and simpler to maintain than many DOM nodes.
- Overly complex gradient stacks can increase paint cost; keep layers minimal and test performance.

Validation

- Confirm CSS-only rendering (no canvas/SVG assets) unless a rare, justified exception is required.
- Confirm the background does not intercept pointer events or add elements to the accessibility tree.

---

Phase 3 — CSS architecture and token integration (revised)

Goal

Keep styling encapsulated and token-driven while allowing subtle gradients and masks as implementation techniques.

Files involved

- components/layout/GlobalBackground.module.css
- app/globals.css (only minimal new tokens if necessary)

Architectural decisions

- Use CSS Modules for component encapsulation and Tailwind for coarse layout utilities only.
- Allowed CSS techniques: `repeating-linear-gradient()`, `linear-gradient()`, layered `background-image`, pseudo-elements, `mask-image`/`-webkit-mask-image` (monochrome only).
- Do not use colorful, neon, radial, or hero-scale gradients.
- Use existing tokens: `--color-bg`, `--color-border`, `--color-muted`, etc. Add only a small set of background-specific tokens if unavoidable (e.g., `--bg-grid-gap`, `--bg-grid-opacity`, `--bg-noise-opacity`) inside `app/globals.css` so they map to theme tokens.

Validation

- Verify all colors reference design tokens, not hard-coded hex values.
- Confirm gradient usage is subtle and monochrome.

---

Phase 4 — Visual tuning for Neo-Brutalist Cyber-Industrial identity (unchanged intent, updated techniques)

Goal

Achieve a background that reads like CAD/blueprint/engineering documentation and remains decorative.

Implementation notes

- Grid lines, ruled separators, and registration marks are produced by repeating-linear-gradient and pseudo-elements.
- Noise and microtexture are implemented as very low-opacity layered gradients and masks, not bitmap images.
- Keep opacities low; minor lines almost invisible on first glance, major lines only slightly more visible.

Validation

- Visual review across breakpoints and locales; ensure the background is appreciable on closer inspection but unobtrusive on first scan.

---

Phase 5 — Mobile and responsive behavior (unchanged goals, CSS-first techniques)

Goal

Keep the background subtle and performant on mobile.

Approach

- Use media queries to remove or simplify certain gradient layers (e.g., drop the noise layer or reduce grid density) on small viewports.
- Prefer removing CSS layers rather than toggling large numbers of DOM nodes.

Validation

- Test at common widths and on long German copy pages for legibility and performance.

---

Phase 6 — Reduced motion and performance hardening (unchanged)

Goal

Keep the background inert and low-cost.

Approach

- No animation for the global layer.
- Prefer CSS-only rendering to avoid JavaScript and reflows.
- Keep gradient stacks minimal to reduce paint cost.

Validation

- Confirm no client JS chunk is added for the background and that Lighthouse/DevTools paint metrics remain low.

---

Phase 7 — Hero effects (revised ownership)

Goal

Allow rich hero-only effects in future without coupling them to GlobalBackground now.

Architectural decision

- Future hero effects are owned by the Hero section itself: a hero may include an internal decorative layer (background-image or pseudo-element) positioned behind hero content.
- Do not prematurely create a shared HeroBackground component. If another section later needs the same effect, extract and generalize at that time.
- If animated hero effects are required in the future, that hero layer may become a Client Component; this should not force GlobalBackground to become client-side.

Validation

- Confirm the hero section can create a local stacking context (position: relative) and add pseudo-element layers that sit above GlobalBackground but below hero content.

---

Phase 8 — App Router integration and verification (simplified)

Goal

Integrate GlobalBackground in `app/[locale]/layout.tsx` without adding unnecessary wrappers.

Approach

- Import and render GlobalBackground once inside `<body>` early.
- Use semantic z-index tokens to control stacking.

Verification checklist

- npm run lint
- npx tsc --noEmit (if applicable)
- npm run build
- Reviewer sub-agent (OPENCODE_GUIDELINES.md)
- Visual-reviewer sub-agent (DESIGN.md)
- Cross-locale visual checks

---

Phase 9 — Semantic z-index tokens (new)

Goal

Avoid magic z-index numbers; introduce semantic stacking tokens for maintainability.

Files involved

- app/globals.css (add tokens and comments describing their meaning)

Recommended token set (example names; implementer picks numeric values):

- --z-bg            /* global decorative background */
- --z-content       /* page content, navbar, main */
- --z-sticky        /* sticky/affixed elements */
- --z-overlay       /* modal backdrops */
- --z-modal         /* modal dialogs */
- --z-toast         /* toasts and transient UI */
- --z-tooltip       /* tooltips and floating helpers */

Why this improves maintainability

- Makes layering decisions explicit and consistent across components.
- Prevents arbitrary values leaking into component styles and avoids conflicts when new layers are added.
- Simplifies future refactors: change one token range rather than hunting numeric z-index values.

Implementation guidance

- Use small contiguous ranges (e.g., bg=0, content=10, sticky=20, overlay=40, modal=50, toast=60, tooltip=70).
- Reference tokens in CSS Modules and critical layout classes: `z-index: var(--z-content)`.
- Document the token semantics in `app/globals.css`.

Validation

- Grep for numeric z-index values in the repo; prefer tokens instead of raw numbers.

---

Unchanged constraints and governance

- No canvas, no Three.js, no bitmap textures, no SVG assets for the global layer.
- No glow, neon, radial/colorful hero gradients, or sci-fi styling.
- Respect `prefers-reduced-motion`.
- Use tokens in `app/globals.css`; avoid hard-coded colors.
- Follow OPENCODE_GUIDELINES.md: read files before edits, run lint/typecheck/build, and run Reviewer / Visual Reviewer checks before marking work complete.

Next steps for implementer

- Persist this updated plan into `.agents/global-background-plan.md` (this file).
- Implement GlobalBackground using layered CSS gradients and pseudo-elements, add minimal tokens, and add semantic z-index tokens to `app/globals.css`.
- Run verification and visual review across locales and breakpoints.

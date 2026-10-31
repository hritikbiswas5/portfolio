Phased Implementation Plan: Global Background System

Context decisions from reviewed docs

- The site is a brand portfolio, so the background should strengthen identity without becoming decorative noise.
- Existing architecture favors Server Components by default and minimal client JS (ARCHITECTURE.md:77, ARCHITECTURE.md:145).
- Styling source of truth is Tailwind v4 + tokens in app/globals.css (DESIGN.md:35, app/globals.css:9).
- Public pages are routed through app/[locale]/layout.tsx, which currently owns <html>, <body>, navigation, main content, and footer (app/[locale]/layout.tsx:36).
- The implementation must preserve the dark-only Neo-Brutalist Cyber-Industrial system

---

Phase 1 — Architectural placement and background contract

Goal

Define the background as a single global layout primitive rendered once for every locale and page.

Files involved

- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css
- app/[locale]/layout.tsx

Architectural decisions

- Create GlobalBackground as a Server Component.
- Do not add 'use client'.
- Do not use Framer Motion.
- Do not fetch Sanity data.
- Do not add translations; the layer is decorative and has no UI copy.
- Render it once from app/[locale]/layout.tsx, directly inside <body>.
- Keep it outside NextIntlClientProvider because it does not need locale context.
- Add a single app-shell wrapper around Navbar, main, and Footer so content has a predictable stacking layer above the background.

Rendering hierarchy

Recommended structure conceptually:

html
  body
    GlobalBackground
    app shell
      NextIntlClientProvider
        Navbar
        main
          page content
        Footer

No code should be generated during this planning phase; this is the intended hierarchy only.

Layering strategy

Use a small semantic stack:

| Layer | Purpose | Suggested z-index |
|---|---|---|
| Background base | Fixed global background | 0 |
| Page shell/content | Navbar, main, footer | 10 |
| Future hero background | Inside hero section only, below hero content | local 0 |
| Future hero content | Text/buttons/metadata | local 10 |
| Existing/future overlays | menus, modals, toasts | above content as needed |

Avoid arbitrary values like 999.

Risks

- If the global background uses negative z-index, it may disappear behind the body background.
- If page content is not placed in a higher stacking context, fixed decorative layers can visually interfere.
- If the body remains fully opaque and all sections use opaque backgrounds, the background may be invisible.

Trade-offs

- A wrapper in app/[locale]/layout.tsx slightly changes layout structure but gives clean layering.
- Rendering outside the i18n provider keeps the component independent but means it cannot use locale-aware future behavior, which is appropriate for a decorative global layer.

Validation strategy

- Confirm GlobalBackground appears on /en and /de.
- Confirm it appears on all nested localized routes.
- Confirm it is rendered only once per page.
- Confirm no hydration boundary is introduced.
- Confirm no client bundle increase from this component.

---

Phase 2 — Component responsibility and internal structure

Goal

Create a reusable, extensible background component with separate internal layers for base, CAD grid, and noise.

Files involved

- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css

Architectural decisions

GlobalBackground should have a narrow responsibility:

- Own only the site-wide decorative background.
- Expose no required props for the initial implementation.
- Avoid business/content semantics.
- Use aria-hidden="true".
- Use pointer-events: none.
- Use position: fixed.
- Use inset: 0.
- Avoid layout shifts entirely.

Recommended internal conceptual layers:

GlobalBackground root
  base industrial canvas layer
  CAD grid layer
    minor construction lines
    major construction lines
  procedural noise layer

CAD grid approach

Prefer CSS-based rendering for the engineering grid.

Recommended approach:

- Use `repeating-linear-gradient()` to render major and minor grid lines.
- Layer multiple CSS backgrounds where appropriate.
- Keep opacity extremely low (approximately 2–3%).
- Use existing design tokens for all colors.
- Avoid introducing additional DOM elements solely for rendering the grid.

This approach is simpler, easier to maintain, and generally more performant than rendering decorative DOM nodes.

Noise approach

The global noise layer should remain extremely subtle.

Preferred approaches, in order:

1. Layered CSS backgrounds.
2. CSS pseudo-elements.
3. Minimal decorative DOM only if the desired visual effect cannot reasonably be achieved with CSS alone.

Avoid runtime randomness, bitmap textures, canvas, or image assets.

The noise should act as a barely perceptible industrial texture rather than a visible pattern.

Validation strategy

- Inspect generated DOM count.
- Confirm the component remains a Server Component.
- Confirm no canvas, svg, image asset, data URI, or gradient CSS is introduced.
- Confirm background does not intercept clicks, selections, hovers, or focus.
- Confirm the layer does not appear in the accessibility tree.

---

Phase 3 — CSS architecture and token integration

Goal

Define maintainable background-specific styling without polluting global CSS.

Files involved

- components/layout/GlobalBackground.module.css
- Optional minimal token additions in app/globals.css

Architectural decisions

Use CSS Modules for the component-specific background system.

Reason:

- The background requires complex pseudo-structural styling.
- Tailwind utilities alone would be noisy for many internal decorative layers.
- Global CSS should stay reserved for design tokens, base styles, and shared utilities.
- CSS Modules keep selectors local and maintainable.
- The component remains reusable without leaking class names globally.

Use global CSS only for tokens, if needed.

Possible token categories:

- background grid opacity
- background grid major-line opacity
- background noise opacity
- background line color source

Do not hardcode new hex colors in the component. Use existing variables from app/globals.css:

- --color-bg
- --color-border
- --color-muted
- --color-accent only if used extremely sparingly, though the initial global layer should probably stay monochrome.

Avoid adding accent blue to the global layer unless visual review proves the system feels too flat. The requirement asks for monochrome noise and subtle CAD grid, so the default should be border/muted-derived only.

Tailwind usage

Use Tailwind only where it improves layout clarity in app/[locale]/layout.tsx, such as:

- relative positioning
- z-index
- min-height

Use CSS Modules inside GlobalBackground for:

- fixed positioning
- line styling
- opacity
- responsive density
- reduced motion handling
- decorative dot positioning

CSS constraints

Must avoid:

- visible decorative gradients
- glow effects
- excessive shadows
- backdrop blur
- image assets
- SVG textures
- decorative animations

CSS gradients are permitted when used purely as implementation techniques (for example, engineering grids or layered background textures) and must never appear as visible gradient styling.

Validation strategy

- Confirm all colors reference existing CSS variables or approved derived values.
- Confirm no hardcoded hex values are introduced in component files.
- Confirm CSS selectors remain local except intentional token use.
- Confirm no global class names are added unless truly reusable.

---

Phase 4 — Visual tuning for Neo-Brutalist Cyber-Industrial identity

Goal

Tune the background so it reads as engineering documentation, not cyberpunk, gaming, Matrix, or AI-startup decoration.

Files involved

- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css
- app/[locale]/layout.tsx

Visual decisions

The global layer should feel like:

- CAD viewport
- technical drafting paper translated into dark mode
- industrial control surface
- engineering documentation substrate

The background establishes the visual identity of the site but must remain secondary to the content.

The hero section is intentionally allowed to carry more visual character than the rest of the site. As users scroll, the visual complexity should decrease so the focus shifts naturally toward the content.

Recommended characteristics:

- Grid lines should be near-invisible at first glance.
- Major grid lines should be only slightly more visible than minor lines.
- Noise should be monochrome and sparse.
- No moving particles.
- No green terminal rain.
- No blue glows.
- No radial emphasis.
- No vignette.
- No decorative diagonal cyber lines unless extremely restrained and CAD-like.
- No “tech wallpaper” look.

Suggested composition

- Base: existing --color-bg.
- Minor grid: very low-opacity --color-border.
- Major grid: slightly stronger --color-border or muted-derived color.
- Noise: tiny static marks using muted/border-derived color at very low opacity.
- Optional drafting marks: a very limited number of tiny crosshair ticks or registration marks, but only if they remain nearly invisible.

Accessibility considerations

- aria-hidden="true" on root decorative wrapper.
- No semantic elements.
- No focusable elements.
- No text content.
- pointer-events: none.
- Do not rely on background for meaning.
- Ensure contrast of foreground text remains unchanged and readable.
- Avoid placing busy lines directly behind dense body text if visual review shows interference.

Risks

- Too much density will compete with content.
- Too much accent color will push into cyberpunk/gaming.
- Too much geometric detail will feel like a dashboard rather than a portfolio.
- If all sections have transparent backgrounds, readability could suffer.

Trade-offs

- A barely visible background may seem underwhelming in screenshots but better supports long-form reading.
- A stronger background may improve immediate identity but risks violating the “never compete with content” requirement.

Validation strategy

- Visual review at desktop, tablet, and mobile.
- Test both English and German routes.
- Check content-heavy sections for readability.
- Check hero area separately, but do not implement hero-only effects.
- Confirm the background is noticeable only after looking longer, not on first scan.

---

Phase 5 — Mobile and responsive behavior

Goal

Ensure the background remains subtle and performant on smaller screens.

Files involved

- components/layout/GlobalBackground.module.css
- components/layout/GlobalBackground.tsx

Architectural decisions

Use CSS media queries inside the CSS Module.

Recommended mobile adjustments:

- Reduce grid density.
- Reduce or hide some decorative noise marks.
- Keep major grid spacing larger.
- Avoid small dense patterns behind mobile body copy.
- Avoid any fixed element that causes paint/repaint issues on scroll.

Mobile considerations

- Fixed backgrounds can be expensive on some mobile browsers if visually complex.
- Dense 1px lines can create moiré effects on high-DPI screens.
- Subtle patterns can become more visible on OLED screens.
- German text may create longer line blocks; background must not reduce readability.

Risks

- The background may become too visually busy on small screens.
- Fixed overlays may increase paint cost during scroll if too many elements exist.
- Very thin lines may shimmer visually while scrolling.

Trade-offs

- Lower mobile density weakens visual identity slightly but protects readability and performance.
- Hiding noise on very small screens may be acceptable because the grid alone can carry the system.

Validation strategy

- Test at common widths: 375px, 390px, 768px, 1024px, 1440px.
- Check long German copy routes.
- Confirm no horizontal overflow.
- Confirm scrolling remains smooth.
- Confirm no text legibility degradation.

---

Phase 6 — Reduced motion and performance hardening

Goal

Make the global layer inert, stable, and cheap to render.

Files involved

- components/layout/GlobalBackground.module.css
- components/layout/GlobalBackground.tsx

Architectural decisions

Initial implementation should contain no motion.

Still include reduced-motion handling defensively:

- Ensure any future decorative animation is disabled under prefers-reduced-motion: reduce.
- Keep the global layer static by default.
- Do not use Framer Motion.
- Do not use timers, randomization, scroll listeners, resize listeners, or browser APIs.

Performance considerations

- Server-rendered static DOM only.
- No hydration.
- No request-time random values.
- No canvas.
- No WebGL.
- No image loading.
- No SVG parsing.
- No CSS filters.
- No layout-affecting animation.
- Avoid excessive DOM nodes.
- Prefer a fixed, bounded number of decorative elements.

Recommended performance budget:

- Grid lines: modest fixed count.
- Noise marks: sparse fixed count.
- Total decorative nodes should remain low enough to be inspectable and maintainable.

Risks

- A large number of absolutely positioned spans can increase style calculation cost.
- Fixed positioned elements can trigger extra compositing work.
- If opacity layering is overused, the background may cause unnecessary paint complexity.

Trade-offs

- No animation means less “alive” but much stronger compliance with the brief.
- Static deterministic noise avoids runtime cost but needs careful visual tuning.

Validation strategy

- Run Lighthouse or browser performance inspection if available.
- Verify no client JS chunk is added for the background.
- Inspect rendered node count.
- Check scroll smoothness.
- Confirm prefers-reduced-motion does not create visual regressions.

Prefer CSS rendering techniques over additional DOM elements whenever they produce an equivalent visual result.

Decorative DOM should be treated as a last resort rather than the default implementation strategy.

---

Phase 7 — Future hero background extensibility

Goal

Make the current global system compatible with a future hero-only layer without implementing that future layer now.

Files involved

Current implementation:

- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css
- app/[locale]/layout.tsx

Future likely files:

- components/sections/HeroBackground.tsx or components/layout/HeroBackground.tsx
- components/sections/Hero.tsx or existing hero section file
- Optional shared decorative utilities if patterns are reused

Architectural decisions

Do not bake hero-specific effects into GlobalBackground.

The global component should remain:

- fixed
- site-wide
- subtle
- static
- decorative
- non-interactive

Future hero background should be:

- section-scoped
- absolutely positioned inside the hero
- clipped to the hero bounds
- layered above the global background but below hero content
- allowed to use a different technical visual vocabulary if later approved

Recommended future layering model:

Global page
  GlobalBackground fixed layer

Hero section
  HeroBackground absolute section layer
  Hero content relative layer

Extensibility rules

- Do not add future props to GlobalBackground unless immediately needed.
- Do not create a generic “BackgroundSystem” abstraction prematurely.
- If shared constants emerge later, extract them then.
- Keep global and hero layers visually related through tokens, not shared implementation complexity.

Risks

- Over-abstracting now could make a simple global layer harder to maintain.
- Combining global and hero effects in one component would make layering and performance harder to reason about.
- Hero animation requirements may later require a Client Component, but that should not affect the global layer.

Trade-offs

- Separate components create more files later but keep responsibilities clean.
- Avoiding early abstraction preserves simplicity while still allowing extension.

Validation strategy

- Confirm current global layer does not assume hero dimensions.
- Confirm hero sections can independently create local stacking contexts later.
- Confirm global background remains visible behind non-opaque hero areas.
- Confirm future client-side hero effects would not force GlobalBackground to become client-side.

---

Phase 8 — App Router integration and verification

Goal

Integrate the background safely into the localized app shell and verify behavior across routes.

Files involved

- app/[locale]/layout.tsx
- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css
- Optional: app/globals.css for minimal tokens only

Architectural decisions

- Import GlobalBackground into app/[locale]/layout.tsx.
- Render it once per localized page shell.
- Keep Navbar, main, and Footer above it via a single shell stacking context.
- Do not alter data fetching.
- Do not alter Sanity queries.
- Do not alter messages/en.json or messages/de.json.
- Do not touch CMS schemas.

Risks

- If placed inside main, the background may not cover navbar/footer.
- If placed inside every page, it will duplicate across routes.
- If placed below content without z-index planning, it may visually overlay content.
- If using position: fixed inside a transformed ancestor, fixed positioning can behave unexpectedly; avoid transforms on the app shell.

Trade-offs

- Adding a layout wrapper is the cleanest approach but is still a layout file change.
- Keeping background separate from provider avoids unnecessary context but slightly separates it from the rest of app composition.

Validation strategy

Required after implementation:

- npm run lint
- Type check, preferably npx tsc --noEmit if no script exists
- npm run build
- Reviewer sub-agent against OPENCODE_GUIDELINES.md
- Visual-reviewer sub-agent against DESIGN.md
- Visual checks for both /en and /de
- Confirm no files outside planned scope changed
- Confirm no dependency changes
- Confirm no SVG/canvas/bitmap/glow introduced
- Confirm no pointer-event interception
- Confirm decorative layer is absent from accessibility tree

---

Recommended final file scope

Primary files:

- components/layout/GlobalBackground.tsx
- components/layout/GlobalBackground.module.css
- app/[locale]/layout.tsx

Optional only if needed:

- app/globals.css for minimal background-related design tokens

Files that should not be touched for this task:

- lib/queries.js
- messages/en.json
- messages/de.json
- Sanity schema files
- package/dependency files
- documentation files, unless explicitly requested later

---

Key implementation principles for the future executor

- Keep GlobalBackground static and server-rendered.
- Use CSS Modules for decorative layer styling.
- Use tokens from app/globals.css.
- Use CSS gradients only as rendering techniques where they are the simplest and most performant solution.
- Avoid visible gradient styling.
- The finished result should still appear as a flat engineering surface rather than a gradient-based design.
- Avoid assets entirely.
- Avoid canvas, SVG, and Three.js.
- Avoid animation for the global layer.
- Keep the layer fixed, decorative, pointer-transparent, and accessibility-hidden.
- Keep future hero effects separate from the global background.

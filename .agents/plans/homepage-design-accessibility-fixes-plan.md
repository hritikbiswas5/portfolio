# Homepage design/accessibility fixes implementation plan

## Implementation plan

### 1. Landmarks / page structure
- `app/[locale]/layout.jsx`, `app/[locale]/page.jsx` — Keep only one `<main>` landmark, preferably in `layout.jsx`, and replace the homepage wrapper with a non-landmark fragment/container.
  - Risk: ensure page-level spacing/background is not tied to the removed `<main>`.

### 2. Hero semantics, layout, and design-system fixes
- `components/sections/HeroSection.tsx` — Remove unused `Grid` import.
  - Risk: none.
- `components/sections/HeroSection.tsx` — Change hero subtitle from `<h2>` to non-heading text while preserving visual styling.
  - Risk: maintain heading hierarchy with later section `<h2>` elements.
- `components/sections/HeroSection.tsx` — Refactor `<Link><Button /></Link>` into one interactive element, likely a `Link` styled with exported `buttonVariants`.
  - Risk: `Button` currently has no `asChild`; avoid nested button/link semantics.
- `components/sections/HeroSection.tsx` — Change hero grid to mobile-first `grid-cols-1 md:grid-cols-2`.
  - Risk: verify metadata spacing still works on narrow widths.
- `components/sections/HeroSection.tsx` — Update hero heading scale to `clamp(4rem, 9vw, 12rem)`.
  - Risk: large heading may affect mobile wrapping; keep `break-words/min-w-0`.

### 3. Grid responsiveness
- `components/layout/Grid.tsx` — Make fixed column mappings responsive, especially `columns={3}` as `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
  - Risk: affects `ProjectGrid` and `FocusGrid`; coordinate with card sizing changes.

### 4. Section spacing
- `components/layout/Section.tsx` — Change section padding from `py-16` to mobile-first `py-14 md:py-24`, matching `DESIGN.md` spacing.
  - Risk: none; single Tailwind class change, no dependencies.

### 5. Design-system card treatments
- `components/ui/LinkArrow.tsx` — Replace `>>>` with `→`.
  - Risk/dependency: if task 13 localizes project-link text later, keep arrow component content-agnostic.
- `components/ui/ProjectCard.tsx` — Replace `bg-background` with `bg-brand-surface` and ensure border uses brand token.
  - Risk: preserve existing image/layout behavior.
- `components/ui/ProjectCard.tsx` — Add muted readable description styling: `text-brand-muted`, `leading-relaxed`, and line clamp.
  - Risk: line-clamp utility must already be available through Tailwind; if unavailable, use equivalent Tailwind-compatible CSS class only if supported.
- `components/sections/FocusGrid.tsx` — Apply DESIGN.md card treatment: `bg-brand-surface`, `border border-brand-border`, `rounded-[2px]`, and card-only shadow.
  - Risk: global CSS currently forces `border-radius: 0 !important`; implementation may need to resolve this without broad redesign.
- `components/sections/FocusGrid.tsx` — Render only populated focus cards, and show fallback UI when all CMS fields are empty.
  - Risk: fallback UI string must be localized via messages, not hardcoded.

### 6. Internationalization
- `messages/en.json`, `messages/de.json` — Add localized UI keys for project section label/title, tech section label/title, focus section label/title/card labels/fallback, contact resume label, footer GitHub aria-label, footer LinkedIn aria-label, and any section-level UI labels consumed by these components.
  - Risk: preserve existing message structure and valid JSON.
- `app/[locale]/page.jsx` — Fetch homepage UI translations via `getTranslations` and pass labels/titles/fallback text into section components; also pass localized footer social aria-labels into `Footer` through the layout/footer data path.
  - Risk: keep Sanity-owned portfolio content separate from next-intl UI labels.
- `components/sections/ProjectGrid.tsx` — Replace hardcoded `PROJECTS` / `Selected Work` with props from `page.jsx`.
  - Risk: consider whether `View Project` remains in `ProjectCard`; if changed, pass localized label through `ProjectGrid`.
- `components/sections/TechSnapshot.tsx` — Replace hardcoded `TECH` / `Technology Snapshot` with props from `page.jsx`.
  - Risk: none.
- `components/sections/FocusGrid.tsx` — Replace default hardcoded labels/card titles with localized props.
  - Risk: do not fallback to English literals in component defaults.
- `components/sections/ContactSection.tsx` — Replace hardcoded `DOWNLOAD CV` with localized prop from `page.jsx`.
  - Risk: keep Sanity `buttonLabel` for email CTA unchanged because Sanity owns that content.

### 7. Accessibility fixes
- `components/layout/Navbar.tsx` — Add DESIGN.md focus-visible ring classes to nav links.
  - Risk: active/hover classes should not obscure focus indication.
- `components/ui/LinkArrow.tsx` — Add DESIGN.md focus-visible ring classes to the link.
  - Risk: keep the arrow visible and non-decorative.
- `components/layout/Footer.tsx` — Add DESIGN.md focus-visible ring classes to social links.
  - Risk: ensure icon-only links remain keyboard-visible.
- `components/layout/Footer.tsx` — Add localized `aria-label` to GitHub and LinkedIn links, sourced via `getTranslations`/`useTranslations` from new keys such as `footer.githubLabel` and `footer.linkedinLabel`.
  - Risk: none; follows existing i18n pattern used elsewhere in the plan.
- `components/sections/ContactSection.tsx` — Add `aria-hidden="true"` to decorative Lucide `Mail` and `Download` icons.
  - Risk: button text must remain visible.
- `app/globals.css` — Add `color-scheme: dark` for the dark-only site.
  - Risk: place globally without changing theme behavior.

### 8. Readable muted metadata token
- `DESIGN.md` — Add exactly one token-table row for `--color-brand-muted-readable` / `text-brand-muted-readable` / `#808080`, reserved for meaningful muted informational text.
  - Risk: this is the only planned `DESIGN.md` edit.
- `app/globals.css` — Add `--color-muted-readable: #808080` and map it to `--color-brand-muted-readable` in `@theme inline`.
  - Risk: do not alter existing `--color-brand-muted`.
- `components/ui/MetadataStrip.tsx` — Replace `text-brand-muted` with `text-brand-muted-readable`.
  - Risk: metadata remains meaningful status/location text and must pass WCAG AA.

### 9. Verification after implementation
- Run lint, type check, and `next build` per `AGENTS.md`.
  - Risk: exact commands should be taken from project scripts before running.

## Coverage checklist

- [x] 1 duplicate `<main>` planned
- [x] 2 hero subtitle heading demotion planned
- [x] 3 nested interactive hero CTA planned
- [x] 4 unused `Grid` import planned
- [x] 5 hero mobile grid fallback planned
- [x] 6 responsive `Grid.tsx` planned
- [x] 7 hero heading clamp planned
- [x] 8 `>>>` to `→` planned
- [x] 9 `ProjectCard` surface token planned
- [x] 10 `FocusGrid` card treatment planned
- [x] 11 `FocusGrid` empty CMS fallback planned
- [x] 12 `ProjectCard` description styling/clamp planned
- [x] 13 hardcoded UI strings moved to messages planned
- [x] 14 visible focus states planned
- [x] 15 footer social `aria-label`s planned
- [x] 16 decorative Lucide icons hidden planned
- [x] 17 `color-scheme: dark` planned
- [x] 18 readable muted token + metadata update planned
- [x] 19 Section spacing fix planned

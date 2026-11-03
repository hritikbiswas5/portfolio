# Architecture

Read when a task touches routing, data flow, rendering, or i18n. Repo rules live in `AGENTS.md`; visual rules in `DESIGN.md`; the content model in `docs/SCHEMA.md`.

## Principles

- **Single source of truth.** Each piece of information has one owner: Sanity (content), `messages/*.json` (UI strings), React (presentation), Tailwind (styling).
- **Schemas drive the UI.** Design the content model first. Never change a schema just to suit a component.
- **Server first.** Client Components exist only for interactivity, animation, or browser APIs.
- **Stability over cleverness.** Prefer patterns that stay readable years later.

## System overview

Browser → Vercel → Next.js App Router (locale routing, Server Components, GROQ queries, Client Components) → Sanity Content Lake.

The Sanity Studio is embedded in the repo but sits outside locale routing and stays architecturally separate from the public app.

## Data flow

Sanity → GROQ query (`lib/queries.js`) → Page → Sections → Reusable components.

Pages own data fetching. Components receive props and contain no portfolio content. Reusable UI stays content-agnostic.

## Rendering

- Statically generate where possible; dynamic routes use `generateStaticParams`.
- Update content through ISR.
- Optimize images through Sanity and fonts through `next/font`.

## Internationalization

- **UI strings** (navigation, buttons, labels) live in `messages/en.json` and `messages/de.json`.
- **Portfolio content** is authored in Sanity with locale-specific fields.

Keeping these separate avoids duplicate ownership.

## Error handling

- Missing CMS content renders a fallback UI.
- Route errors use Next.js error boundaries; unknown routes use `not-found`.
- Studio failures stay isolated from the public app.

## Decisions

- **ADR-001:** Server Components are the default.
- **ADR-002:** Sanity is the single source of truth for portfolio content.
- **ADR-003:** The Studio is embedded in the repo but separate from the public app.
- **ADR-004:** All GROQ queries are centralized in `lib/queries.js`.
- **ADR-005:** UI localization (next-intl) and content localization (Sanity) are separate.
- **ADR-006:** `proxy.js` is the middleware entry point.
- **ADR-007:** Dynamic route `params` are awaited before use (Next.js 16).
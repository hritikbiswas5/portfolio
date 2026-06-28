# ARCHITECTURE.md

> **Portfolio:** Hritik Biswas — Personal Portfolio
> **Purpose:** System Architecture & Technical Decisions
> **Stack:** Next.js 16 · App Router · JavaScript/TypeScript · Tailwind CSS v4 · Sanity v3 · next-intl v4 · Framer Motion
>
> **Related Documents**
>
> * `PORTFOLIO_PLAN.md` — Project vision, roadmap, and milestones
> * `Portfolio_schema_structure.md` — Canonical CMS content model
> * `DESIGN.md` — Visual design system and UI rules
> * `OPENCODE_GUIDELINES.md` — Implementation standards and AI workflow

---

# 1. Purpose

This document defines the architectural principles and technical decisions of the portfolio.

It explains **how the system is organized**, **why architectural decisions were made**, and **how future development should preserve those decisions**.

This document intentionally avoids implementation details that are better represented by the source code itself.

---

# 2. Architecture Principles

These principles govern every architectural decision.

## Content Owns Nothing in Code

Portfolio content never lives inside React components.

Sanity owns all portfolio data.

React renders that data.

---

## Single Source of Truth

Every piece of information has exactly one owner.

Content is never duplicated across:

* components
* schemas
* translation files

---

## Schemas Drive the UI

The content model is designed first.

Components exist to render that model.

The schema should never be modified simply to satisfy a component implementation.

---

## Separation of Concerns

| Layer                     | Responsibility                       |
| ------------------------- | ------------------------------------ |
| Sanity                    | Content management                   |
| GROQ                      | Data retrieval                       |
| Next.js Server Components | Routing, rendering and data fetching |
| React Client Components   | Interactivity only                   |
| Tailwind CSS              | Presentation                         |
| next-intl                 | UI localization                      |

No layer performs another layer's responsibility.

---

## Server First

Server Components are the default.

Client Components exist only when browser APIs, React state, animations, or user interaction require them.

---

## Stability Over Cleverness

Architecture should prioritize long-term clarity over short-term optimization.

Patterns should remain understandable years later.

---

# 3. System Overview

```
Browser
    │
    ▼
Vercel
    │
    ▼
Next.js App Router
    │
    ├── Locale Routing (next-intl)
    ├── Server Components
    ├── GROQ Queries
    └── Client Components
            │
            ▼
        Sanity Content Lake
```

---

# 4. Repository Organization

The project follows standard Next.js App Router conventions.

Major areas of responsibility:

| Directory     | Purpose                                     |
| ------------- | ------------------------------------------- |
| `app/`        | Routing, layouts and page composition       |
| `components/` | Reusable UI, layouts and page sections      |
| `lib/`        | Shared utilities, Sanity client and queries |
| `sanity/`     | CMS schemas and configuration               |
| `studio/`     | Standalone Sanity Studio                    |
| `messages/`   | UI translations                             |
| `public/`     | Static assets                               |

The exact folder structure may evolve over time, but these responsibilities should remain consistent.

---

# 5. Application Architecture

## Routing

All public pages are locale-aware and use the Next.js App Router.

The Sanity Studio remains outside locale routing.

---

## Rendering

Pages are Server Components by default.

Client Components are limited to:

* Framer Motion
* language switching
* browser APIs
* interactive UI

---

## Data Flow

Application data follows a single direction:

```
Sanity
    │
GROQ Query
    │
Page
    │
Sections
    │
Reusable Components
```

Components never fetch their own content.

Pages own data fetching.

---

# 6. CMS Architecture

Sanity is the single source of truth for all portfolio content.

The CMS owns:

* portfolio information
* projects
* experience
* education
* homepage content
* SEO content

The application owns presentation only.

Singleton documents are used where appropriate to prevent duplicated global content.

Sanity Studio is embedded within the repository but remains architecturally separate from the public application.

---

# 7. Data Ownership

| Content                 | Owner                   |
| ----------------------- | ----------------------- |
| Portfolio content       | Sanity                  |
| Homepage content        | Sanity                  |
| Projects                | Sanity                  |
| Experience              | Sanity                  |
| Education               | Sanity                  |
| SEO content             | Sanity                  |
| UI labels               | next-intl message files |
| Layout and presentation | React                   |
| Styling                 | Tailwind CSS            |

Content should always have exactly one owner.

---

# 8. Rendering Strategy

The portfolio is optimized for static generation.

Where appropriate:

* pages are statically generated
* dynamic routes use `generateStaticParams`
* updated content is delivered through ISR
* client-side rendering is reserved for interactive features only

---

# 9. Component Architecture

The application follows a layered component structure.

```
Pages
    │
Layouts
    │
Sections
    │
Reusable UI Components
```

Guidelines:

* Pages fetch data.
* Components receive props.
* Components contain no portfolio content.
* Components should have a single responsibility.
* Reusable UI should remain content-agnostic.

---

# 10. Query Architecture

All GROQ queries are centralized.

Guidelines:

* queries are defined in one location
* pages import named queries
* components never define queries
* explicit field projections are preferred
* queries should request only required data

---

# 11. Internationalization

The application uses next-intl v4.

Two categories of translated content exist.

### UI

Navigation, buttons and interface labels are stored in message files.

### Portfolio Content

Project descriptions and other authored content are managed in Sanity using locale-specific fields.

This keeps UI localization separate from CMS content.

---

# 12. Styling Strategy

Visual rules are defined in `DESIGN.md`.

Architecture-level constraints are:

* Tailwind CSS is the styling system
* Design tokens are the single source of truth
* Server Components own layout
* Client Components own interaction only

Visual implementation details belong in `DESIGN.md`, not this document.

---

# 13. Performance Strategy

Performance is achieved through architecture rather than optimization tricks.

Principles:

* Server Components by default
* Static generation where possible
* Minimal client JavaScript
* Optimized image delivery through Sanity
* Font optimization through `next/font`

---

# 14. Error Handling

The application should fail gracefully.

Guidelines:

* missing CMS content produces fallback UI
* route errors use Next.js error boundaries
* unknown routes use `not-found`
* Studio failures remain isolated from the portfolio application

---

# 15. Future Growth

The architecture is intended to scale without restructuring.

New functionality should follow existing patterns.

Expected future additions include:

* additional pages
* more CMS schemas
* additional locales
* blog expansion
* search
* analytics

These should extend the architecture rather than replace it.

---

# 16. Architecture Decision Records

## ADR-001 — Server Components by Default

Server Components are the default rendering model.

Client Components are introduced only when interactivity requires them.

---

## ADR-002 — Sanity as the Single Source of Truth

All portfolio content is managed through Sanity.

Application code never owns portfolio content.

---

## ADR-003 — Embedded Sanity Studio

The Studio is maintained within the repository while remaining architecturally separate from the public application.

---

## ADR-004 — Centralized GROQ Queries

All GROQ queries are defined in a shared location.

Pages consume queries.

Components never construct queries.

---

## ADR-005 — UI and Content Localization are Separate

UI strings belong to next-intl.

Portfolio content belongs to Sanity.

This separation keeps responsibilities clear.

---

## ADR-006 — `proxy.js` for Locale Middleware

The project uses `proxy.js` as the Next.js middleware entry point.

This convention must remain consistent across the repository.

---

## ADR-007 — Next.js 16 Async Route Parameters

Dynamic route parameters are awaited before use.

This convention applies to every dynamic page and layout.

---

*This document captures the long-term architectural decisions of the portfolio. It should evolve only when the architecture itself changes—not when individual files, folders, or implementation details change.*
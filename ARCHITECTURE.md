# ARCHITECTURE.md

> **Portfolio:** Hritik Biswas — Personal Portfolio
> **Author:** Hritik Biswas
> **Stack:** Next.js 16 · App Router · JavaScript · TypeScript · Tailwind CSS v4 · Sanity v3 · next-intl v4 · Framer Motion
> **Related Documents:**
> - `PORTFOLIO_PLAN.md` — Vision, roadmap, milestones, and phased delivery strategy
> - `Portfolio_schema_structure.md` — Canonical CMS content model and schema definitions
> - `OPENCODE_GUIDELINES.md` — Coding standards, prompt templates, and verification workflow

---

## 1. Purpose

This document defines the **architecture** of the portfolio — how the system is structured, why each decision was made, and how the parts relate to one another.

It does not describe implementation details, coding conventions, or deployment procedures. Those belong in `OPENCODE_GUIDELINES.md` and `PORTFOLIO_PLAN.md` respectively.

This document should be consulted before making any structural change to the codebase.

---

## 2. Architecture Principles

These principles govern every architectural decision in the project. When in doubt, return to them.

### 2.1 Content Owns Nothing in Code

Application code does not contain portfolio content. Text, images, project details, experience, and education all live exclusively in Sanity. React components render; Sanity provides.

### 2.2 Single Source of Truth

Every piece of content has exactly one owner. There is no duplication of content across schemas, components, or locale files. If a piece of information changes, it changes in one place only.

### 2.3 Schemas Drive the UI

The content model is designed first. Components are then built to render what the schemas provide. The schema is not adapted to suit an existing component.

### 2.4 Separation of Concerns

| Layer | Responsibility |
|---|---|
| Sanity | Content authoring and storage |
| GROQ | Data retrieval and projection |
| Next.js (Server) | Data fetching, rendering, routing |
| React (Client) | Interactivity and motion only |
| Tailwind CSS | Visual presentation |
| next-intl | Locale routing and translation |

No layer should perform the responsibilities of another.

### 2.5 Stability Over Cleverness

Architectural patterns are chosen for long-term clarity. A pattern that is obvious to revisit in two years is preferred over a clever optimization that obscures intent.

### 2.6 Progressive Complexity

The architecture accommodates growth without requiring restructuring. New schemas, pages, languages, and features should be addable by following existing patterns rather than modifying them.

---

## 3. System Overview

```
┌────────────────────────────────────────────────────────────┐
│                         Browser                            │
└────────────────────┬───────────────────────────────────────┘
                     │
┌────────────────────▼───────────────────────────────────────┐
│                  Vercel (Edge + Serverless)                 │
│                                                            │
│   ┌─────────────────────────────────────────────────────┐  │
│   │                   Next.js 16                        │  │
│   │                                                     │  │
│   │   App Router  ─────────────────  Middleware         │  │
│   │        │                            (proxy.js)      │  │
│   │        │                                │           │  │
│   │   [locale]/ ◄── next-intl ─────── Locale Routing   │  │
│   │        │                                            │  │
│   │   Server Components                                 │  │
│   │        │                                            │  │
│   │   GROQ Queries ────────────► Sanity CDN             │  │
│   │                                                     │  │
│   │   Client Components (islands)                       │  │
│   │   └── Framer Motion                                 │  │
│   │   └── Language Switcher                             │  │
│   │   └── Interactive UI                                │  │
│   │                                                     │  │
│   │   /studio ──────────────────► Sanity Studio         │  │
│   └─────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────┘
                     │
┌────────────────────▼───────────────────────────────────────┐
│                  Sanity (Hosted CMS)                        │
│   Content Lake · CDN · GROQ API · Sanity Studio             │
└────────────────────────────────────────────────────────────┘
```

---

## 4. Repository Architecture

The repository uses JavaScript and TypeScript. Either language may be used where it best serves the file's purpose.
```
portfolio/
├── app/
│   ├── [locale]/                  ← All user-facing routes live here
│   │   ├── layout.jsx             ← Root locale layout (server component)
│   │   ├── page.jsx               ← Home page
│   │   ├── projects/
│   │   │   ├── page.jsx           ← Projects listing
│   │   │   └── [slug]/
│   │   │       └── page.jsx       ← Project detail (dynamic)
│   │   ├── about/
│   │   │   └── page.jsx
│   │   └── blog/
│   │       ├── page.jsx           ← Blog listing (Phase 9+)
│   │       └── [slug]/
│   │           └── page.jsx       ← Blog detail (Phase 9+)
│   └── studio/
│       └── [[...tool]]/
│           └── page.jsx           ← Embedded Sanity Studio
│
├── components/
│   ├── layout/                    ← Structural site components
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── ui/                        ← Reusable, content-agnostic UI primitives
│   │   ├── Button.jsx
│   │   ├── Badge.jsx
│   │   ├── Card.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SectionHeader.jsx
│   │   ├── TechnologyTag.jsx
│   │   └── Timeline.jsx
│   ├── sections/                  ← Page-level content sections
│   │   ├── Hero.jsx
│   │   ├── AboutPreview.jsx
│   │   ├── FeaturedProjects.jsx
│   │   ├── TechnicalSnapshot.jsx
│   │   └── ContactCTA.jsx
│   └── easter-eggs/               ← Hidden interactive features
│       └── KonamiCode.jsx
│
├── i18n/
│   ├── routing.js                 ← Locale definitions and pathnames
│   └── request.js                 ← Per-request locale resolution
│
├── lib/
│   ├── sanity.js                  ← Sanity client configuration
│   ├── queries.js                 ← All GROQ query definitions
│   ├── fonts.js                   ← next/font configuration
│   └── utils.js                   ← Shared utility functions
│
├── messages/
│   ├── en.json                    ← English UI translations
│   └── de.json                    ← German UI translations
│
├── sanity/
│   ├── schemas/                   ← All Sanity schema definitions
│   │   ├── index.js               ← Schema registry (exports all)
│   │   ├── siteSettings.js
│   │   ├── home.js
│   │   ├── project.js
│   │   ├── experience.js
│   │   ├── education.js
│   │   └── blog.js
│   └── sanity.config.js           ← Sanity Studio configuration
│
├── public/
│   └── images/                    ← Static assets (favicons, OG fallbacks)
│
├── proxy.js                       ← next-intl middleware (NOT middleware.js)
├── next.config.js
└── .env.local                     ← Never committed
```

### Directory Conventions

`app/` contains only routing, page assembly, and metadata generation. No business logic, no hardcoded content.

`components/` is divided into three layers: structural (`layout/`), reusable primitives (`ui/`), and content sections (`sections/`). Components do not fetch their own data.

`lib/queries.js` is the single location for all GROQ queries. Pages import named queries; they do not construct query strings inline.

`sanity/schemas/` mirrors the structure defined in `Portfolio_schema_structure.md`. Each schema is a separate file. `index.js` is the only file that imports and registers them.

---

## 5. Application Architecture

### 5.1 Routing

All user-facing routes are nested under `app/[locale]/`. This is a Next.js App Router dynamic segment that next-intl intercepts via middleware to resolve the active locale before any page renders.

The middleware file is named `proxy.js` — not `middleware.js` — to avoid conflicts with existing Next.js middleware behavior in this project configuration.

Static routes: `/`, `/projects`, `/about`, `/blog`
Dynamic routes: `/projects/[slug]`, `/blog/[slug]`
Embedded studio: `/studio` (excluded from locale routing)

### 5.2 Server and Client Components

The default for every component is a **server component**. A component is only marked `'use client'` when it requires:

- React hooks (`useState`, `useEffect`, `useRouter`, etc.)
- Framer Motion animations
- Browser APIs
- Event listeners

This constraint keeps data fetching on the server, reduces JavaScript shipped to the browser, and avoids hydration issues.

The root locale layout (`app/[locale]/layout.jsx`) is a server component. Client functionality is isolated to leaf components or small interactive islands.

### 5.3 Data Flow

```
Sanity Content Lake
       │
       ▼
  GROQ Query (lib/queries.js)
       │
       ▼
  Page Component (server)
       │
       ├── Props passed down to section components
       │
       └── Section components pass props to UI primitives
```

Data flows strictly top-down. No component fetches its own data except the page that owns it. No global state library is used — data requirements are scoped to page-level fetches.

---

## 6. CMS Architecture

The complete content model — schemas, fields, relationships, and data ownership — is defined in `Portfolio_schema_structure.md`.

This section describes how the CMS integrates with the application, not what it contains.

### 6.1 Sanity Client

A single Sanity client is configured in `lib/sanity.js`. It is the only place where the project ID, dataset, and API version are defined. All GROQ queries are executed through this client.

### 6.2 Singleton Documents

Site Settings and Home are singleton documents. They are configured in `sanity/sanity.config.js` to prevent duplicate creation in the Studio. The application always fetches these with `[0]` projections since only one document of each type will ever exist.

### 6.3 Studio Embedding

Sanity Studio is embedded at `/studio` using the Next.js App Router. This route is excluded from:
- Locale routing (no `[locale]` prefix)
- The sitemap
- `robots.js` crawl rules

The Studio is a separate React application rendered inside the Next.js host. It does not share components with the portfolio UI.

### 6.4 Image Handling

All images are stored in Sanity's asset pipeline. The `@sanity/image-url` builder is used to generate optimized URLs with width, height, and format parameters. These URLs are passed to Next.js `<Image>` components for additional optimization at the CDN level.

No images are stored in `public/` except static assets that are not managed through the CMS (favicons, OG fallback images).

---

## 7. Data Ownership

Each piece of content has exactly one owner. The table below defines ownership for every category of information.

| Content | Owner |
|---|---|
| Name, title, tagline, status | Site Settings (Sanity) |
| Email, GitHub, LinkedIn, Resume | Site Settings (Sanity) |
| SEO defaults | Site Settings (Sanity) |
| Footer copy | Site Settings (Sanity) |
| Hero content | Home (Sanity) |
| Featured project logic | Project document (`featured` flag) |
| Technical snapshot on homepage | Home (Sanity) |
| Project details, case studies | Project document (Sanity) |
| Professional experience | Experience document (Sanity) |
| Education history | Education document (Sanity) |
| Blog posts | Blog document (Sanity) |
| UI labels, button text, nav links | Translation files (`messages/`) |
| Page-specific SEO | Each page's Sanity document |
| Component structure | React components |
| Visual presentation | Tailwind CSS |

The `messages/` files in this project own **only UI strings** — labels, navigation text, button copy, and structural interface elements. They do not own biography, project descriptions, or any substantive portfolio content.

---

## 8. Rendering Strategy

### 8.1 Static Generation (Default)

All portfolio pages are statically generated at build time. Content is fetched from Sanity during the build and rendered to static HTML. This provides:

- Maximum performance (pages served from CDN)
- No cold starts on Vercel
- Predictable behavior under load

### 8.2 Dynamic Routes

Dynamic routes (`/projects/[slug]`, `/blog/[slug]`) use `generateStaticParams` to enumerate all slugs at build time and pre-render every page statically.

### 8.3 Revalidation

When content is updated in Sanity, a Vercel webhook triggers Incremental Static Regeneration (ISR) to rebuild affected pages without a full deployment. This keeps the site fast while allowing live content updates.

### 8.4 Client-Side Rendering

Client rendering is scoped exclusively to interactive components: the language switcher, animated elements, and easter eggs. These are rendered as islands within otherwise static pages.

### 8.5 Sanity Studio

The Studio route (`/studio`) is rendered entirely client-side. It is not statically generated and is not part of the public portfolio. Vercel treats it as a standard SPA.

---

## 9. Component Architecture

### 9.1 Component Hierarchy

```
Page (app/[locale]/*/page.jsx)
│
├── Layout (components/layout/)
│   ├── Navbar
│   └── Footer
│
├── Sections (components/sections/)
│   ├── Hero
│   ├── FeaturedProjects
│   └── ContactCTA
│
└── UI Primitives (components/ui/)
    ├── ProjectCard
    ├── SectionHeader
    ├── TechnologyTag
    └── Badge
```

### 9.2 Component Contracts

Every component:

- Accepts data through props only
- Contains no hardcoded portfolio content
- Has a single, named responsibility
- Is usable in more than one context (or is a section component explicitly scoped to one page)

Section components (`sections/`) are the only components allowed to be page-specific. They exist to encapsulate a full content area and keep page files clean.

UI primitives (`ui/`) must be fully reusable across any page, any locale, any content.

### 9.3 Animation

Framer Motion is the only animation library. It is used only in `'use client'` components. Animation is applied at the section or card level — never globally.

Animations follow the design principle: motion supports the interface, it does not perform. Entry animations use `whileInView` with modest `y` and `opacity` transitions. No looping animations, no dramatic transforms.

---

## 10. Query Architecture

All GROQ queries are defined and exported from `lib/queries.js`. Pages import named query constants and pass them to the Sanity client. Query strings are never constructed inline inside components or pages.

### 10.1 Query Conventions

Queries use explicit field projections. They never use `*` to return all fields. This reduces payload size and makes the data contract between Sanity and the component explicit.

```
// Pattern: named export, explicit projection
export const FEATURED_PROJECTS_QUERY = `
  *[_type == "project" && featured == true] | order(order asc) {
    title,
    slug,
    shortDescription,
    coverImage,
    technologies,
    status
  }
`
```

### 10.2 Query Ownership

Each query is owned by the page or section that uses it. The naming convention reflects this: `HOME_FEATURED_PROJECTS_QUERY`, `PROJECTS_LISTING_QUERY`, `PROJECT_DETAIL_QUERY`.

Queries are never shared between pages unless the data requirement is genuinely identical. Separate pages that happen to fetch similar data should use separate named queries to avoid coupling.

---

## 11. Internationalization Strategy

### 11.1 Locale Architecture

next-intl v4 handles all internationalization. Two locales are supported: `en` (English, default) and `de` (German).

All routes are prefixed with the active locale: `/en/projects`, `/de/projekte`. The middleware (`proxy.js`) intercepts every request, resolves the locale, and rewrites the URL before the request reaches the Next.js router.

`setRequestLocale(locale)` is the first call inside every locale layout and page component. This is a next-intl v4 requirement for static rendering compatibility.

### 11.2 Content vs. UI Translation

This project distinguishes two categories of internationalized content:

**UI strings** (owned by `messages/en.json` and `messages/de.json`):
Navigation labels, button copy, section headings, status labels, and structural interface text. These are translated statically and managed in the repository.

**CMS content** (owned by Sanity):
Project descriptions, experience summaries, and blog posts where a full translation is warranted. These are handled by adding locale-specific fields to the relevant schemas (e.g., `description_en`, `description_de`) and selecting the appropriate field based on the active locale at query time.

This approach avoids a third-party Sanity i18n plugin dependency while keeping schema complexity manageable at the current content scale.

### 11.3 Locale Routing

Locale-aware navigation uses `Link` and `useRouter` from the next-intl navigation helpers (`@/i18n/navigation`), not from `next/link` or `next/navigation` directly. This ensures locale prefixes are preserved on all internal links and programmatic navigation.

---

## 12. Styling Strategy

### 12.1 Tailwind CSS v4

Tailwind CSS v4 is the only styling mechanism. All visual decisions — color, spacing, typography, layout — are expressed through Tailwind utility classes directly in component JSX.

Custom CSS files are not used for component styling. The exception is global baseline styles (resets, font loading, CSS custom property definitions) which live in the global stylesheet.

### 12.2 Design Tokens

The design system is defined as CSS custom properties and mapped to Tailwind's theme configuration. The locked token set is:

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `#080808` | Page background |
| `--color-surface` | `#0F0F0F` | Card and panel backgrounds |
| `--color-border` | `#1E1E1E` | Structural dividers |
| `--color-text` | `#F0F0F0` | Primary text |
| `--color-muted` | `#555555` | Labels and metadata |
| `--color-accent` | `#2D7EFF` | Primary accent |
| `--color-accent-dim` | `#1A4799` | Hover states |
| `--color-danger` | `#FF3B00` | Easter eggs only |

These tokens are locked. They are not modified during feature development. Any design change requires an explicit decision recorded as an ADR.

### 12.3 Typography

Three typefaces are configured through `next/font/google` in `lib/fonts.js` and applied via CSS variables:

| Role | Font |
|---|---|
| Display and headings | Space Grotesk |
| Body and UI | Inter |
| Code and monospace (sparingly) | JetBrains Mono |

### 12.4 Design Constraints

The Neo-Brutalist Cyber-Industrial aesthetic enforces the following hard constraints:

- Maximum border-radius: `2px`
- No box shadows
- No gradients
- No glow effects
- Borders (`1px`, `--color-border`) are used to define structure in place of shadows or spacing alone

---

## 13. Performance Strategy

### 13.1 JavaScript Budget

Client JavaScript is minimized by defaulting all components to server components. Interactive behavior is isolated to small client components. The Framer Motion bundle is only loaded on pages and components that use it.

### 13.2 Image Optimization

All CMS images pass through the `@sanity/image-url` builder with explicit width, height, and format parameters before being passed to Next.js `<Image>`. This produces optimized URLs from Sanity's CDN while Next.js handles responsive sizing, lazy loading, and WebP conversion.

### 13.3 Static Generation

The static generation strategy (Section 8) ensures that production page loads are served from Vercel's edge CDN with no server computation per request.

### 13.4 Font Loading

Fonts are loaded via `next/font/google` which handles subsetting, preloading, and zero layout shift. Fonts are configured once in `lib/fonts.js` and applied globally through the root layout.

---

## 14. Error Handling Strategy

### 14.1 Missing CMS Content

GROQ queries that return no results should be handled gracefully at the page level. Pages check for null content before rendering and display appropriate fallback states rather than throwing runtime errors.

### 14.2 Next.js Error Boundaries

`error.jsx` files are placed at the `[locale]` route level to catch unhandled errors and display a locale-aware error page. `not-found.jsx` handles unknown routes.

### 14.3 Sanity Studio Isolation

Errors in the Sanity Studio do not propagate to the portfolio. The Studio is a separate React root rendered in its own route, isolated from the main application error boundaries.

---

## 15. Future Growth

The architecture is designed to accommodate the following additions without structural changes:

**New pages** — Add a new directory under `app/[locale]/`. Follow existing page patterns for data fetching and metadata generation.

**New schemas** — Add a schema file to `sanity/schemas/` and register it in `index.js`. Add corresponding GROQ queries to `lib/queries.js`.

**Additional languages** — Add the locale to `i18n/routing.js`, create a new `messages/[locale].json` file, and add locale-specific fields to relevant Sanity schemas.

**Blog** — The routing and schema infrastructure is already in place. Publishing requires populating Sanity with blog content and completing the blog listing and detail page components.

**Search** — Can be implemented as a client component using Sanity's search API or a third-party integration. No routing changes required.

**Analytics** — Added at the Vercel or layout level. No architectural changes required.

---

## 16. Architecture Decision Records

### ADR-001 — Language Choice

**Decision:**
The repository supports both JavaScript and TypeScript. Either may be used for any file.

**Reasoning:**
Both languages are fully compatible with the chosen stack. The choice per file should be made based on what best serves clarity, tooling, and maintainability — not a project-wide constraint.

**Consequence:**
New files may be written in `.js`, `.jsx`, `.ts`, or `.tsx` as appropriate. Consistency within a feature or module is preferred over arbitrary mixing, but no language is prohibited.
---

### ADR-002 — Sanity v3 as the Content Layer

**Decision:** All portfolio content is stored in Sanity. The application does not use local Markdown files or a database.

**Reasoning:** Sanity provides a hosted, structured content store with a real-time editing interface, image optimization CDN, and a flexible GROQ query language. It allows content to be updated without a code deployment and scales to any content complexity that the portfolio might reach.

**Consequence:** Content updates require Sanity credentials. The application has a build-time dependency on the Sanity Content Lake.

---

### ADR-003 — Embedded Studio at /studio

**Decision:** Sanity Studio is embedded in the Next.js application at the `/studio` route rather than deployed as a standalone application.

**Reasoning:** Embedding the Studio eliminates the need to maintain a separate deployment, separate environment, and separate URL. For a solo portfolio with a single author, this significantly reduces operational complexity.

**Consequence:** The Studio is publicly accessible at `/studio`. It is protected by Sanity's own authentication. It is excluded from the sitemap and robots.txt.

---

### ADR-004 — Middleware Named proxy.js

**Decision:** The next-intl middleware file is named `proxy.js`, not `middleware.js`.

**Reasoning:** This project's configuration produced conflicts when using the standard `middleware.js` filename. Renaming to `proxy.js` and referencing it explicitly in `next.config.js` resolves the conflict while preserving all middleware behavior.

**Consequence:** Any developer working on this project must be aware that `proxy.js` is the middleware entry point. The standard Next.js filename convention does not apply here.

---

### ADR-005 — No Sanity i18n Plugin

**Decision:** Multilingual CMS content is handled by adding locale-specific fields to schemas (e.g., `description_en`, `description_de`) rather than using the Sanity i18n plugin.

**Reasoning:** The Sanity i18n plugin introduces significant schema complexity, custom Studio UI, and additional configuration overhead. At the current content scale (one author, two languages, a limited set of schema types), parallel locale fields are simpler to implement, simpler to query, and simpler to maintain. The tradeoff is accepted: if a third language is added, schema complexity will increase proportionally.

**Consequence:** Adding a third language requires schema field additions and new query projections. This is an acceptable cost at the current scale.

---

### ADR-006 — All GROQ Queries Centralized in lib/queries.js

**Decision:** All GROQ query strings are defined as named exports in `lib/queries.js`. Pages and components import named queries; they do not construct query strings inline.

**Reasoning:** Inline query strings scatter the data contract across the codebase, making it difficult to audit what fields are requested, identify duplicate queries, or update a query consistently. Centralizing queries creates a single location to review, optimize, and test all data fetching.

**Consequence:** Any new data requirement must result in a named export in `lib/queries.js` before it is used in a page or component.

---

### ADR-007 — params Awaited Before Destructuring

**Decision:** In all dynamic route pages, `params` is awaited before destructuring in Next.js 16.

**Reasoning:** Next.js 16 changed `params` to return a Promise in dynamic route segments. Destructuring without awaiting produces a runtime error. This convention is enforced across all dynamic pages.

**Consequence:** Every dynamic page must include `const { locale, slug } = await params` (or equivalent) before accessing route parameters.

---

*This document reflects the architecture as of Phase 2 (CMS Foundation). It will be updated as significant architectural decisions are made in subsequent phases.*
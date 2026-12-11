# Portfolio — Hritik Biswas

Portfolio of Hritik Biswas, Automation & Robotics engineer. Live at `Live at [hritikbiswas.vercel.app](https://hritikbiswas.vercel.app)`.

## Features

- Bilingual routing for English and German with locale-aware metadata and hreflang alternates.
- All portfolio content is managed in Sanity with field-level EN/DE localization.
- Sanity Studio is embedded in the app at `/studio`.
- Pages are statically generated at build time, with on-demand ISR triggered by a signed Sanity webhook.
- The hero robot arm runs two-link inverse kinematics driven by Framer Motion springs.
- Built to the WCAG AA accessibility target: keyboard access, visible focus, and reduced-motion fallbacks.

## Stack

Next.js 16 App Router, TypeScript, Tailwind CSS v4, Sanity v3, next-intl v4, Framer Motion, deployed on Vercel.

## Getting started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/hritikbiswas5/portfolio.git
cd portfolio
npm install
copy .env.example .env.local
npm run dev
```

Fill in the values in `.env.local` before starting the dev server. On macOS or Linux use `cp .env.example .env.local`.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build the production bundle. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run migrate:localize` | Migrate Sanity content to field-level localization. |
| `npm run fix:array-keys` | Repair Portable Text array keys in Sanity content. |

## Project structure

```text
app/[locale]/       Localized pages and locale layout
app/studio/         Embedded Sanity Studio route
app/api/            Revalidation webhook
components/         Presentation components, grouped by area
lib/queries.js      All GROQ queries
messages/           EN and DE UI strings
studio/schemaTypes/ Sanity schema registration
docs/               Architecture and schema documentation
i18n/               Locale routing and request config
```

## Content model

Sanity owns all portfolio content, `messages/*.json` owns all UI strings, and React owns presentation only. The data flow and schema details are described in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and [docs/SCHEMA.md](docs/SCHEMA.md).

## Docs

- [DESIGN.md](DESIGN.md) — design tokens and visual rules.
- [PRODUCT.md](PRODUCT.md) — audience, brand personality, and anti-references.
- [AGENTS.md](AGENTS.md) — repository conventions and implementation rules.

## License

Source is published for reference. All rights reserved.

Content, text, and imagery © Hritik Biswas.

<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know
This version has breaking changes — APIs, conventions, and file
structure may all differ from your training data. Read the
relevant guide in `node_modules/next/dist/docs/` before writing
any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Hritik Biswas Portfolio — Agent Instructions

## Stack
- Next.js 15, App Router, JavaScript ONLY — no TypeScript, no .ts or .tsx files
- Tailwind CSS v4
- next-intl v4 (locales: en, de — files in i18n/routing.js and i18n/request.js)
- Sanity v3 via next-sanity (Studio at /studio)
- Framer Motion (installed, not yet configured)

## Critical rules
- NEVER create .ts or .tsx files — JavaScript only (.js, .jsx)
- ALWAYS use functions.bash to run commands and write files
- ALWAYS await params before destructuring (Next.js 15 — params is a Promise)
- ALWAYS call setRequestLocale(locale) as first line in locale layout/page functions
- NEVER import from next/link directly — use Link from @/i18n/navigation
- NEVER import from next/navigation useRouter — use from @/i18n/navigation
- The middleware file is named proxy.js NOT middleware.js (Next.js 16 change)

## Design system
- Background: #080808, Surface: #0F0F0F, Border: #1E1E1E
- Text: #F0F0F0, Muted: #555555
- Accent: #2D7EFF, Accent-dim: #1A4799, Danger: #FF3B00
- Max border-radius: 2px — hard edges everywhere
- No shadows, no gradients, no glow effects
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (code/mono only)

## Folder structure
- Pages: app/[locale]/*.jsx
- Components: components/layout/, components/ui/, components/easter-eggs/
- Translations: messages/en.json, messages/de.json
- Sanity schemas: sanity/schemas/
- Utilities: lib/fonts.js, lib/sanity.js
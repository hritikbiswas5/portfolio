# Implementation Plan: Wire Homepage to Sanity CMS

## Scope

- Create `lib/queries.js`
- Update `app/[locale]/page.jsx`
- Update `components/sections/FocusGrid.tsx`

No other files modified.

---

## 1. Create `lib/queries.js`

Centralize all GROQ queries. Named exports, fetch only required fields.

### `homeQuery`

```groq
*[_type == "home"][0]{
  heroHeading,
  heroSubheading,
  heroDescription,
  primaryCtaLabel,
  primaryCtaLink,
  building,
  learning,
  lookingFor,
  technicalSnapshot,
  featuredProjectsTitle,
  featuredProjectsDescription,
  contactHeading,
  contactDescription,
  contactButtonLabel,
  seoTitle,
  seoDescription,
  seoImage
}
```

### `siteSettingsQuery`

```groq
*[_type == "siteSettings"][0]{
  preferredName,
  professionalTitle,
  tagline,
  status,
  location,
  profilePhoto,
  siteTitle,
  siteDescription,
  defaultOgImage
}
```

### `featuredProjectsQuery`

```groq
*[_type == "project" && featured == true]
| order(order asc, year desc){
  title,
  "slug": slug.current,
  shortDescription,
  technologies,
  status,
  "coverImage": coverImage.asset->url,
  category,
  year
}
```

**Note:** `coverImage` uses `asset->url` to resolve the image URL correctly.

---

## 2. Update `app/[locale]/page.jsx`

Replace all hardcoded portfolio content with Sanity data. Fetch in parallel to avoid waterfalls.

### Imports

```js
import client from '@/lib/sanity'
import { homeQuery, siteSettingsQuery, featuredProjectsQuery } from '@/lib/queries'
```

### Data fetching

```js
const [home, settings, featuredProjects] = await Promise.all([
  client.fetch(homeQuery),
  client.fetch(siteSettingsQuery),
  client.fetch(featuredProjectsQuery)
])
```

### HeroSection mapping

```js
const heroData = {
  title: settings.preferredName?.toUpperCase(),
  subtitle: home.heroSubheading,
  description: home.heroDescription,
  cta: {
    label: home.primaryCtaLabel,
    href: home.primaryCtaLink
  },
  metadata: [
    `STATUS: ${settings.status}`,
    `LOC: ${settings.location}`,
    'REV 1.0'
  ]
}
```

### Focus data — pass flat, no transformation

```js
const focusData = {
  building: home.building,
  learning: home.learning,
  lookingFor: home.lookingFor
}
```

### Tech snapshot

```js
const techTags = home.technicalSnapshot
```

### Featured projects transformation

```js
const projects = featuredProjects.map(p => ({
  title: p.title,
  description: p.shortDescription,
  image: p.coverImage,
  tags: p.technologies,
  status: p.status,
  href: `/${locale}/projects/${p.slug}`
}))
```

### Component usage (unchanged structure)

```jsx
<HeroSection {...heroData} />
<FocusGrid data={focusData} />
<TechSnapshot tags={techTags} />
<ProjectGrid projects={projects} />
```

---

## 3. Update `components/sections/FocusGrid.tsx`

### New interface

```ts
type Props = {
  data: {
    building: string
    learning: string
    lookingFor: string
  }
}
```

### Internal rendering

Render `data.building`, `data.learning`, and `data.lookingFor` as plain strings directly — do not wrap them in arrays.

Example rendering approach:

```ts
const sections = [
  { title: 'BUILDING', content: data.building },
  { title: 'LEARNING', content: data.learning },
  { title: 'LOOKING FOR', content: data.lookingFor }
]

// When rendering, output the content string directly, e.g.:
// <p>{section.content}</p>
```

This keeps the UI identical but avoids creating single-item arrays.

### Add optional label/title props

```ts
label?: string
title?: string
```

Default fallbacks: `label="FOCUS"` and `title="Current Focus"`.

---

## Data Flow

```
Sanity CMS
  ↓
lib/queries.js
  ↓
app/[locale]/page.jsx (parallel server fetches)
  ↓
data mapping layer
  ↓
HeroSection ← home + siteSettings
FocusGrid   ← home (flat)
TechSnapshot ← home (technicalSnapshot)
ProjectGrid ← project documents
```

---

## Files

| Action | File |
|--------|------|
| Create | `lib/queries.js` |
| Modify | `app/[locale]/page.jsx` |
| Modify | `components/sections/FocusGrid.tsx` |

---

## Assumptions

1. `home` is a singleton document.
2. `ProjectGrid` expects: `title`, `description`, `image`, `tags`, `status`, `href`.
3. `technicalSnapshot` maps directly to TechSnapshot tags.
4. `building`/`learning`/`lookingFor` are single strings.
5. `coverImage.asset->url` returns a usable absolute URL.

---

## Post-Implementation Verification

```bash
npm run lint
npm run typecheck
next build
```

Check:
- No inline GROQ outside `lib/queries.js`
- No hardcoded portfolio content in JSX
- Only the three planned files modified
- No console.log or TODOs

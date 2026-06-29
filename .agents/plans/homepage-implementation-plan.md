# Homepage Implementation Plan

---

## Current Architecture

### Data flow

Sanity → GROQ queries (`lib/queries.js`)
→ fetched in `app/[locale]/page.jsx` (via `client.fetch(...)`)
→ props passed to section components
→ layout wrapper in `app/[locale]/layout.jsx`

### Current homepage section order

1. HeroSection
2. FocusGrid
3. TechSnapshot
4. ProjectGrid

### Global layout structure

```
<NextIntlClientProvider>
  <Navbar />
  <main>{children}</main>
</NextIntlClientProvider>
```

Footer must go **after `main`**, inside the layout.

---

## 1. Update `lib/queries.js`

Add these fields to `siteSettingsQuery`:

- `github`
- `linkedin`
- `email`
- `footerText`
- `copyright`

### Resulting query

```
*[_type == "siteSettings"][0]{
  fullName,
  professionalTitle,
  tagline,
  status,
  location,
  profilePhoto,
  siteTitle,
  siteDescription,
  defaultOgImage,
  github,
  linkedin,
  email,
  footerText,
  copyright
}
```

No changes to `homeQuery` or `featuredProjectsQuery` — all needed fields already exist.

---

## 2. Footer Component

`components/layout/Footer.tsx`

### Props

```ts
type FooterProps = {
  footerText?: string
  copyright?: string
  github?: string
  linkedin?: string
}
```

### Layout & rules

- Full width
- `border-t border-brand-border`
- `py-6`
- Flex row, `justify-between items-center`
- No background (transparent)
- **Left**: `font-mono text-brand-muted text-sm` — shows `copyright` (or `footerText` as fallback)
- **Right**: GitHub + LinkedIn icon links

### Icons

- `import { Github, Linkedin } from "lucide-react"`
- `size={20}`
- `text-brand-muted`, `hover:text-brand-text`
- Links open in new tab with `rel="noopener noreferrer"`

---

## 3. Insert Footer into Layout

`app/[locale]/layout.jsx`

### Import

```ts
import Footer from "@/components/layout/Footer"
import { siteSettingsQuery } from "@/lib/queries"
import client from "@/lib/sanity"
```

### Fetch settings inside layout

```ts
const settings = await client.fetch(siteSettingsQuery)
```

### Placement

After `<main>` and before closing `</NextIntlClientProvider>`:

```tsx
<Footer
  footerText={settings.footerText}
  copyright={settings.copyright}
  github={settings.github}
  linkedin={settings.linkedin}
/>
```

---

## 4. AboutSection Component

`components/sections/AboutSection.tsx`

### Props

```ts
type AboutSectionProps = {
  title?: string
  preview?: string
  buttonLabel?: string
  locale: string
}
```

### Layout & rules

- `border-t border-brand-border py-24`
- `grid md:grid-cols-2 gap-12`

### Left column

- Mono label: `font-mono text-brand-muted text-sm uppercase` — text: `"ABOUT"`
- Heading: `font-heading uppercase text-brand-text text-3xl md:text-4xl` — content: `title`

### Right column

- Preview text: `font-sans text-brand-muted leading-relaxed`
- Button (secondary style) linking to `/${locale}/about` — label: `buttonLabel`

---

## 5. ContactSection Component

`components/sections/ContactSection.tsx`

### Props

```ts
type ContactSectionProps = {
  heading?: string
  description?: string
  buttonLabel?: string
  email?: string
}
```

### Layout & rules

- `border-t border-b border-brand-border py-20`
- Centered container: `max-w-[var(--container-xl)] mx-auto px-6 text-center`

### Heading

- `font-heading uppercase text-brand-text text-3xl md:text-4xl`

### Description

- `font-sans text-brand-muted max-w-xl mx-auto mt-4`

### CTA Button

- `import { Mail } from "lucide-react"`
- Links to `mailto:{email}`
- Uses existing Button component (primary accent style)
- Icon `Mail size={16}` inside the button

---

## 6. Update `app/[locale]/page.jsx`

### New imports

```ts
import AboutSection from "@/components/sections/AboutSection"
import ContactSection from "@/components/sections/ContactSection"
```

### Destructure email from settings

```ts
const { email } = settings
```

### New section order (final)

```tsx
<HeroSection {...heroData} />

<FocusGrid data={focusData} />

<AboutSection
  title={home.aboutTitle}
  preview={home.aboutPreview}
  buttonLabel={home.aboutButtonLabel}
  locale={locale}
/>

<TechSnapshot tags={techTags} />

<ProjectGrid projects={projects} />

<ContactSection
  heading={home.contactHeading}
  description={home.contactDescription}
  buttonLabel={home.contactButtonLabel}
  email={settings.email}
/>
```

---

## 7. Sanity Schema Check

Fields already present in `studio/schemas/home.js`:

- `aboutTitle` ✓
- `aboutPreview` ✓
- `aboutButtonLabel` ✓
- `contactHeading` ✓
- `contactDescription` ✓
- `contactButtonLabel` ✓

Fields to verify/add in `studio/schemas/siteSettings.js`:

- `github` — should be added if missing
- `linkedin` — should be added if missing
- `email` — should be added if missing
- `footerText` — should be added if missing
- `copyright` — should be added if missing

---

## 8. Design System Compliance (from DESIGN.md)

| Rule | Apply |
|------|-------|
| No border radius | ✅ No `rounded-*` anywhere |
| No shadows | ✅ No `shadow-*` anywhere |
| No gradients | ✅ No `bg-gradient-*` anywhere |
| Borders: `border-brand-border` only | ✅ Always use `border-brand-border` |
| Colors: only `brand-*` tokens | ✅ No arbitrary color values |
| Font heading: `font-heading` (Space Grotesk) | ✅ Used for headings |
| Font sans: `font-sans` (Inter) | ✅ Used for body text |
| Font mono: `font-mono` (JetBrains Mono) | ✅ Used for metadata/labels |
| Icon size: 16px or 20px only | ✅ `size={16}` or `size={20}` |
| Lucide React only | ✅ Already installed, no new deps |

---

## 9. Files Changed

### New files

| File | Purpose |
|------|---------|
| `components/layout/Footer.tsx` | Global site footer |
| `components/sections/AboutSection.tsx` | About preview section |
| `components/sections/ContactSection.tsx` | Contact CTA section |

### Modified files

| File | Changes |
|------|---------|
| `lib/queries.js` | Add `github`, `linkedin`, `email`, `footerText`, `copyright` to `siteSettingsQuery` |
| `app/[locale]/page.jsx` | Import 2 new sections, add email destructuring, render 3 new components |
| `app/[locale]/layout.jsx` | Import Footer + siteSettingsQuery + client, fetch settings, render Footer |
| `studio/schemas/siteSettings.js` | Add missing fields if not present |

---

## 10. Sanity Client Import

```ts
import client from "@/lib/sanity"
```

(Default export from `lib/sanity.js` — **not** `@/lib/sanity.client`)

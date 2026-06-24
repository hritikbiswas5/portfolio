# Schema Implementation Plan

**Date:** 2026-06-24
**Source documents:** `Portfolio_schema_structure.md` (canonical content model), `ARCHITECTURE.md` (singleton guidance, Studio config)
**Files to create/modify:**
- `sanity/schemas/siteSettings.js` (new)
- `sanity/schemas/home.js` (new)
- `sanity/schemas/project.js` (new)
- `sanity/schemas/experience.js` (new)
- `sanity/schemas/education.js` (new)
- `sanity/schemas/index.js` (registry, modify)
- `sanity/sanity.config.js` (desk structure updates)
- (optionally) `sanity/deskStructure.js` (new — imported from sanity.config.js)

---

## 1. `sanity/schemas/siteSettings.js` — Singleton

### Type
- `document` — enforced singleton via fixed documentId `siteSettings` in desk structure.

### Fields

#### Identity
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `fullName` | `string` | `Rule.required().min(2)` |
| `preferredName` | `string` | optional |
| `professionalTitle` | `string` | `Rule.required()` |
| `shortTagline` | `string` | optional, max 160 |
| `currentStatus` | `string` | optional |
| `location` | `string` | optional |
| `profilePhoto` | `image` | hotspot: true; sub-field `alt` (string, `Rule.required()`) |

#### Contact
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `email` | `string` | `Rule.required().email()` |
| `githubUrl` | `url` | optional, `Rule.uri({allowRelative: false})` |
| `linkedInUrl` | `url` | optional, `Rule.uri({allowRelative: false})` |
| `resume` | `file` | accept PDF; `Rule.required()` optional; validate file extension `'pdf'` |

#### Professional Status
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `availability` | `string` (enum) | `['Available', 'Open to opportunities', 'Not looking']` — `Rule.required()` |
| `employmentType` | `string` (enum) | `['Full-time', 'Part-time', 'Contract', 'Freelance', 'Open to any']` — optional |
| `lookingFor` | `text` | free-text, optional |

#### Social Links (Array of Objects)
- Array name: `socialLinks`
- Each item:
  - `platform`: `string` (enum) — `['GitHub', 'LinkedIn', 'Twitter', 'X', 'Mastodon', 'Website', 'Other']` — required
  - `url`: `url` — required, `Rule.uri({allowRelative: false})`
  - `label`: `string` — optional display text
  - `active`: `boolean` — default true

#### Areas of Interest
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `areasOfInterest` | `array` of `string` | max 50 items, each max 50 chars |

#### SEO
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `siteTitle` | `string` | `Rule.required()` |
| `siteDescription` | `text` | optional, max 300 |
| `keywords` | `array` of `string` | max 30 items |
| `defaultOpenGraphImage` | `image` | optional; sub-field `alt` (string) |
| `favicon` | `image` | optional |

#### Footer
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `footerText` | `text` | optional |
| `copyrightText` | `string` | optional |

#### Localization
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `defaultLanguage` | `string` (enum) | `['en', 'de']` — `Rule.required()` |
| `supportedLanguages` | `array` of `string` (enum) | same enum values — `Rule.unique()` |

#### Structured Data
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `structuredData` | `text` | optional — stores JSON-LD as text string |

### Preview
- `title`: `fullName`
- `subtitle`: `professionalTitle`

---

## 2. `sanity/schemas/home.js` — Singleton

### Type
- `document` — enforced singleton via fixed documentId `home` in desk structure.

### Fields

#### Hero
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `heroHeading` | `string` | `Rule.required()`, max 140 |
| `heroSubheading` | `string` | optional |
| `heroDescription` | `block` (Portable Text) | optional |
| `primaryCtaLabel` | `string` | optional |
| `primaryCtaLink` | `object` | link object (see Link Object pattern below) |

#### Link Object Pattern (used for CTA links)
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `type` | `string` (enum) | `['internal', 'external']` — required |
| `internalRef` | `reference` → `project` (or broader) | optional, required if `type === 'internal'` |
| `url` | `url` | optional, required if `type === 'external'`, `Rule.uri({allowRelative: false})` |
| `label` | `string` | optional display text |

Validation: at least one of `internalRef` or `url` must be present.

#### Current Focus (Array of Objects)
- Array name: `currentFocus`
- Each item:
  - `key`: `string` (enum) — `['Building', 'Learning', 'LookingFor']` — required
  - `title`: `string` — required
  - `description`: `text` — optional
  - `active`: `boolean` — default true
- Validation: `Rule.unique()` on `key`

#### About Preview
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `aboutPreviewTitle` | `string` | optional |
| `aboutPreviewText` | `text` or `block` (Portable Text) | optional |
| `aboutPreviewButtonLabel` | `string` | optional |
| `aboutPreviewButtonLink` | `object` | same Link Object pattern |

#### Technical Snapshot (Array of Objects)
- Array name: `technicalSnapshot`
- Each item:
  - `tech`: `string` — required
  - `icon`: `image` — optional
  - `order`: `number` (integer ≥ 0) — optional for sorting

#### Featured Projects
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `featuredProjectsSectionTitle` | `string` | optional |
| `featuredProjectsSectionDescription` | `text` | optional |
| `featuredProjectsManual` | `array` of `reference` → `project` | optional override — if empty, UI fetches by `featured == true` |

#### Contact CTA
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `contactCtaHeading` | `string` | optional |
| `contactCtaDescription` | `text` | optional |
| `contactCtaButtonLabel` | `string` | optional |
| `contactCtaButtonLink` | `object` | Link Object pattern |

#### SEO (homepage-specific)
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `title` | `string` | optional (falls back to siteSettings.siteTitle) |
| `description` | `string` | optional |
| `openGraphImage` | `image` | optional (falls back to siteSettings.defaultOpenGraphImage) |

### Preview
- `title`: `heroHeading`

---

## 3. `sanity/schemas/project.js` — Document

### Type
- `document` — many instances.

### Fields

#### Basic Information
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `title` | `string` | `Rule.required()` |
| `slug` | `slug` | source: `title`; `Rule.required()`; ensure uniqueness |
| `shortDescription` | `string` | `Rule.required()`, max 220 |
| `featured` | `boolean` | default `false` |
| `order` | `number` | integer ≥ 0, for manual ordering |
| `status` | `string` (enum) | `['Completed', 'In progress', 'Planned', 'Archived']` — `Rule.required()` |

#### Overview
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `overview` | `text` | optional |
| `problemStatement` | `text` | optional |

#### Technical Details
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `technologies` | `array` of `string` | max 50, `Rule.unique()` |
| `role` | `string` | optional |
| `teamSize` | `number` | integer ≥ 1, optional |
| `duration` | `string` | free-form, optional |

#### Case Study
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `caseStudy` | `block` (Portable Text) | suggested: Background, Problem, Architecture, Implementation, Challenges, Results, Lessons Learned |

#### Media
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `coverImage` | `image` | hotspot: true; sub-field `alt` (string, `Rule.required()`) |
| `gallery` | `array` of `image` | each with sub-field `caption` (string) |
| `videoUrl` | `url` | optional |

#### Links (Array of Objects)
- Array name: `links`
- Each item:
  - `label`: `string` — required
  - `url`: `url` — required, `Rule.uri()` validation

#### Classification
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `category` | `string` (enum) | `['Open-source', 'Commercial', 'Personal', 'Research', 'Other']` — `Rule.required()` |
| `year` | `number` | integer, min 1900, max current year + 1 |

#### Skills Demonstrated
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `skillsDemonstrated` | `array` of `string` | tags |

#### SEO
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `title` | `string` | optional (falls back to project title) |
| `description` | `string` | optional |
| `openGraphImage` | `image` | optional |

### Preview
- `title`: `title`
- `subtitle`: `shortDescription`
- `media`: `coverImage`

### Notes
- `slug` should be unique across all projects; use `Rule.custom()` or rely on Sanity's slug plugin uniqueness check.

---

## 4. `sanity/schemas/experience.js` — Document

### Type
- `document` — many instances (timeline entries).

### Fields

#### Basic Information
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `company` | `string` | `Rule.required()` |
| `position` | `string` | `Rule.required()` |
| `employmentType` | `string` (enum) | `['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance', 'Self-employed']` — optional |
| `location` | `string` | optional |

#### Timeline
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `startDate` | `date` | `Rule.required()` |
| `endDate` | `date` | optional (absent if `currentRole === true`) |
| `currentRole` | `boolean` | default `false` — if true, `endDate` must be empty |

#### Summary
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `shortSummary` | `text` | optional, max 300 |

#### Experience Narrative
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `experienceNarrative` | `block` (Portable Text) | optional — responsibilities, technologies, challenges, achievements, impact, lessons |

#### Technologies & Skills
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `technologies` | `array` of `string` | tags, `Rule.unique()` |
| `skillsDeveloped` | `array` of `string` | tags |

#### Achievements
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `achievements` | `block` (Portable Text) | optional |

#### Ordering
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `order` | `number` | integer ≥ 0, for timeline sorting override |

### Preview
- `title`: `position`
- `subtitle`: `company` (+ dates)

### Validation rules
- If `currentRole === true`, `endDate` must be undefined/empty.
- `startDate` must not be after `endDate` (if both present).

---

## 5. `sanity/schemas/education.js` — Document

### Type
- `document` — many instances.

### Fields

#### Basic Information
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `institution` | `string` | `Rule.required()` |
| `degree` | `string` | optional |
| `program` | `string` | optional |
| `location` | `string` | optional |
| `institutionWebsite` | `url` | optional, `Rule.uri({allowRelative: false})` |

#### Timeline
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `startDate` | `date` | optional |
| `endDate` | `date` | optional (absent if `currentlyStudying === true`) |
| `currentlyStudying` | `boolean` | default `false` — if true, `endDate` must be empty |

#### Overview
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `overview` | `block` (Portable Text) | optional |

#### Academic Focus
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `academicFocus` | `array` of `string` | tags (areas of study) |

#### Key Projects
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `keyProjects` | `array` of `reference` → `project` | `Rule.unique()` — do not duplicate project content; reference existing documents |

#### Thesis
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `thesisTitle` | `string` | optional |
| `thesisSummary` | `block` (Portable Text) | optional |
| `supervisor` | `string` | optional |

#### Technologies Learned
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `technologiesLearned` | `array` of `string` | tags |

#### Language of Instruction
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `languageOfInstruction` | `string` (enum + free-text) | `['English', 'German', 'Other']` — optional; if `'Other'`, provide `otherLanguage` free-text field |

#### Ordering
| Field | Type | Validation / Notes |
|-------|------|--------------------|
| `order` | `number` | integer ≥ 0, for timeline ordering |

### Preview
- `title`: `institution`
- `subtitle`: `degree` + `program`

---

## 6. `sanity/schemas/index.js` — Registry

### Purpose
Single file that imports all schema definitions and exports them as a types array for the Studio.

### Structure
```js
// Pattern: named exports from each schema file, composed into an array
import siteSettings from './siteSettings'
import home from './home'
import project from './project'
import experience from './experience'
import education from './education'

export default [siteSettings, home, project, experience, education]
```

### Notes
- Order within the array determines Studio type list order.
- Schema `name` property in each file must match the `_type` value used in GROQ queries.
- This file is the **only** place where schemas are registered (per `ARCHITECTURE.md:186`).

---

## 7. `sanity/sanity.config.js` — Singleton Enforcement

### Changes Required

1. **Import desk structure helper** or inline the desk structure in `sanity.config.js`:
   - Use `deskTool` plugin and provide a custom `structure` function:
     ```js
     structure: (S, context) => {
       return S.list()
         .title('Content')
         .items([
           // Singleton: Site Settings
           S.listItem()
             .title('Site Settings')
             .id('siteSettings')
             .child(
               S.document()
                 .schemaType('siteSettings')
                 .documentId('siteSettings')
             ),
           // Singleton: Home
           S.listItem()
             .title('Home')
             .id('home')
             .child(
               S.document()
                 .schemaType('home')
                 .documentId('home')
             ),
           // Divider
           S.divider(),
           // Document lists (non-singletons)
           S.documentTypeListItem('project').title('Projects'),
           S.documentTypeListItem('experience').title('Experience'),
           S.documentTypeListItem('education').title('Education'),
         ])
     }
     ```

2. **Alternatively, extract to `sanity/deskStructure.js`** to keep `sanity.config.js` clean:
   - Export the structure function from `sanity/deskStructure.js`.
   - Import and pass it to `deskTool({ structure })`.

### Key Behaviors
- `S.document().schemaType('siteSettings').documentId('siteSettings')` opens the single document or creates it on first access.
- No `S.documentTypeList('siteSettings')` or `S.documentTypeListItem('siteSettings')` is added — users cannot create duplicates via the desk.
- Non-singleton types (project, experience, education) retain the default `S.documentTypeListItem()` so editors can create/manage many.

---

## 8. Enums / Predefined Option Lists (Cross-Schema Reference)

| Enum Name | Values | Used In |
|-----------|--------|---------|
| Availability | `['Available', 'Open to opportunities', 'Not looking']` | `siteSettings.availability` |
| Employment Type | `['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship', 'Self-employed', 'Open to any']` | `siteSettings.employmentType`, `experience.employmentType` |
| Project Status | `['Completed', 'In progress', 'Planned', 'Archived']` | `project.status` |
| Project Category | `['Open-source', 'Commercial', 'Personal', 'Research', 'Other']` | `project.category` |
| Current Focus Keys | `['Building', 'Learning', 'LookingFor']` | `home.currentFocus[].key` |
| Social Platform | `['GitHub', 'LinkedIn', 'Twitter', 'X', 'Mastodon', 'Website', 'Other']` | `siteSettings.socialLinks[].platform` |
| Supported Language | `['en', 'de']` | `siteSettings.defaultLanguage`, `siteSettings.supportedLanguages[]` |
| Language of Instruction | `['English', 'German', 'Other']` | `education.languageOfInstruction` |

---

## 9. Cross-Document References

| Source | Target | Field | Purpose |
|--------|--------|-------|---------|
| `education` | `project` | `keyProjects[]` | Link projects to education without duplicating content |
| `home` (optional) | `project` | `featuredProjectsManual[]` | Editor override for featured project selection |
| `home` (optional) | `project` (or general) | `primaryCtaLink.internalRef` | CTA link to a project or other document |
| `home` (optional) | `project` (or general) | `aboutPreviewButtonLink.internalRef` | About section CTA link |

---

## 10. Shared Validation Rules

| Rule | Applied to |
|------|-----------|
| `Rule.unique()` | Array fields: `technologies`, `skillsDeveloped`, `technologiesLearned`, `academicFocus`, `supportedLanguages`, `keyProjects`, `currentFocus[].key` |
| `endDate` absent when `currentRole` / `currentlyStudying` is true | `experience`, `education` |
| `startDate` ≤ `endDate` (if both present) | `experience`, `education` |
| Slug uniqueness | `project.slug` |
| Required alt text on images | All `image` fields with sub-field `alt` |
| File type restriction (PDF only) | `siteSettings.resume` |

---

## 11. Implementation Order

1. Create `sanity/schemas/siteSettings.js`
2. Create `sanity/schemas/home.js`
3. Create `sanity/schemas/project.js`
4. Create `sanity/schemas/experience.js`
5. Create `sanity/schemas/education.js`
6. Modify `sanity/schemas/index.js` to register all 5 schemas
7. Update `sanity/sanity.config.js` (or create `sanity/deskStructure.js`) for singleton enforcement
8. Run lint, typecheck, and `next build` to verify
9. Test Studio manually: singletons appear once, duplicates cannot be created, document types work correctly

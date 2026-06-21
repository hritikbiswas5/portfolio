# Hritik Biswas — Portfolio Build Plan
> Automation & Robotics, TU Dortmund  
> Stack: Next.js 15 · Tailwind CSS v4 · Sanity v3 · next-intl v4 · Framer Motion  
> Deploy: Vercel · Repo: git@github.com:hritikbiswas5/portfolio.git

---

## Agent Setup (How to Work Efficiently)

| Agent | Model | Role |
|---|---|---|
| **Planner** | Claude (this chat) | All decisions, prompt writing, debugging diagnosis |
| **Builder** | GPT-5.3 via Campus-KI in OpenCode | Executes code — always use `functions.bash` |
| **Verifier** | GPT-5 mini | Reviews files before and after Builder runs |

**Rule:** Never go to GPT-5.3 without a fully written prompt from Claude first.  
**Rule:** Always use `functions.bash` explicitly in every OpenCode instruction.  
**Rule:** Paste file contents into prompts — never let GPT-5.3 assume what exists.

### Verifier Prompt Template (GPT-5 mini)
```
You are a code reviewer for a Next.js 15 + next-intl v4 + Sanity v3 + Tailwind CSS v4 
project in JavaScript (no TypeScript).

Review this file and tell me:
1. Any bugs or errors
2. Anything that conflicts with Next.js 15 App Router conventions
3. Anything missing based on what the file is supposed to do
4. Whether it looks correct — yes or no with reasoning

Do NOT rewrite anything. Only review and report.

[paste file]
```

---

## Design System (locked — do not change)

### Colors
```css
--color-bg:         #080808   /* near-black background */
--color-surface:    #0F0F0F   /* card / panel backgrounds */
--color-border:     #1E1E1E   /* structural dividers */
--color-text:       #F0F0F0   /* primary text */
--color-muted:      #555555   /* labels, metadata */
--color-accent:     #2D7EFF   /* electric blue — main accent */
--color-accent-dim: #1A4799   /* hover states */
--color-danger:     #FF3B00   /* easter eggs only */
```

### Typography
| Role | Font | Weights |
|---|---|---|
| Display / Hero | Space Grotesk | 400, 500, 700 |
| Body | Inter | 400, 500 |
| Code / Mono (sparingly) | JetBrains Mono | 400 |

### Design Principles
- **Neo-Brutalist Cyber-Industrial** — raw hardware feel, structural precision
- Hard edges — max `2px` border-radius everywhere
- No shadows, no gradients, no glow effects
- Thin `1px` borders as dividers instead of whitespace
- Flat accent blocks — `2px` left border on cards
- Section headers feel like UI panels: `[ 01 — PROJECTS ]` in Inter
- Inspired by: Sanity.io layout structure + raw industrial hardware energy
- Accent color: electric blue (`#2D7EFF`) — circuit board, not neon sign

---

## Project Structure (final target)

```
portfolio/
├── app/
│   ├── [locale]/
│   │   ├── layout.jsx          ← root locale layout
│   │   ├── page.jsx            ← home page
│   │   ├── projects/
│   │   │   ├── page.jsx        ← projects listing
│   │   │   └── [slug]/
│   │   │       └── page.jsx    ← single project detail
│   │   ├── about/
│   │   │   └── page.jsx
│   │   └── blog/
│   │       ├── page.jsx        ← blog listing (future)
│   │       └── [slug]/
│   │           └── page.jsx    ← single post (future)
│   └── studio/
│       └── [[...tool]]/
│           └── page.jsx        ← embedded Sanity Studio
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── ui/
│   │   ├── ProjectCard.jsx
│   │   └── SectionHeader.jsx
│   └── easter-eggs/
│       └── KonamiCode.jsx
├── i18n/
│   ├── routing.js
│   └── request.js
├── lib/
│   ├── fonts.js
│   └── sanity.js
├── messages/
│   ├── en.json
│   └── de.json
├── sanity/
│   ├── schemas/
│   │   ├── index.js            ← exports all schemas
│   │   ├── project.js
│   │   └── page.js
│   └── sanity.config.js        ← Sanity Studio config
├── public/
│   └── images/
├── middleware.js
├── next.config.js
├── tailwind.config.js
└── .env.local                  ← never commit this
```

---

## Full Build Roadmap

---

### ✅ SESSION 1 — Scaffold (COMPLETE)
**Status: Done and committed**

What was built:
- Next.js 15 App Router in JavaScript
- Tailwind CSS v4 with design system tokens
- next-intl v4 with `/en` and `/de` routing
- Sanity stub at `/studio`
- Google Fonts: Space Grotesk, Inter, JetBrains Mono
- Framer Motion installed
- Hydration error fixed with `setRequestLocale`
- First git commit pushed

---

### 🔲 SESSION 2 — Sanity Init + Schemas
**Goal: Connect Sanity CMS and define content schemas**

#### Pre-session checklist (do in Claude first)
- [ ] Have a Sanity account ready at sanity.io
- [ ] Know your project name: "hritik-portfolio"
- [ ] Decide dataset name: "production"

#### Steps for OpenCode prompt
1. Run `npx sanity init` in `D:\projects\portfolio`
   - Choose: create new project
   - Project name: hritik-portfolio
   - Dataset: production
   - Project output path: same folder (.)
2. Copy the generated `projectId` into `.env.local`
3. Update `sanity/sanity.config.js` with real projectId and dataset
4. Update `app/studio/[[...tool]]/page.jsx` with real config
5. Create `sanity/schemas/project.js` with these fields:
   - `title` (string, required)
   - `slug` (slug, from title)
   - `description` (text)
   - `tags` (array of strings)
   - `coverImage` (image with hotspot)
   - `liveUrl` (url)
   - `githubUrl` (url)
   - `featured` (boolean)
   - `order` (number, for manual sorting)
6. Create `sanity/schemas/index.js` exporting all schemas
7. Verify Studio loads at `localhost:3000/studio`
8. Add one test project entry in Studio

#### Env vars needed in Vercel later
```
NEXT_PUBLIC_SANITY_PROJECT_ID=xxx
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=xxx  (create read token in sanity.io/manage)
```

---

### 🔲 SESSION 3 — Navbar + Layout Shell
**Goal: Global navigation that works across all pages and both locales**

#### Navbar requirements
- Logo: "HB" or "HRITIK BISWAS" in Space Grotesk, accent color
- Links: Home, Projects, About (Blog hidden until ready)
- Language switcher: EN / DE toggle
- Mobile: hamburger menu with slide-down
- Active state: `2px` accent-colored left border or underline
- Style: `1px` bottom border in `--color-border`, background `--color-surface`
- Sticky on scroll

#### Footer requirements  
- Left: name + tagline
- Right: GitHub, LinkedIn icons (SVG, no icon library)
- Bottom: "Built with Next.js + Sanity" in muted color
- Top `1px` border in `--color-border`

#### Key files to create
- `components/layout/Navbar.jsx`
- `components/layout/Footer.jsx`
- Update `app/[locale]/layout.jsx` to include Navbar + Footer

#### Important notes for prompt
- Navbar must use `next-intl` `Link` from `@/i18n/navigation` NOT from `next/link`
- Language switcher uses `useRouter` and `usePathname` from `@/i18n/navigation`
- Mark Navbar as `'use client'` since it uses hooks
- `app/[locale]/layout.jsx` stays a server component — only Navbar is client

---

### 🔲 SESSION 4 — Home Page
**Goal: Full home page with real content and design**

#### Sections (in order)
1. **Hero** — Full viewport height
   - Large: "HRITIK BISWAS" in Space Grotesk 700, accent color
   - Subtitle: "Automation & Robotics · TU Dortmund"
   - Small data block (right side on desktop): City: Dortmund, Status: Available, Year
   - CTA button: "View Projects →" linking to /projects
   - Framer Motion: fade-up on load

2. **About snippet** — 2-column
   - Left: 3-4 sentence intro paragraph
   - Right: skills list as tags (Python, ROS2, MATLAB, Next.js, etc.)
   - Link: "More about me →"

3. **Featured Projects** — Grid (2 columns desktop, 1 mobile)
   - Fetched from Sanity where `featured == true`
   - ProjectCard component
   - Link: "All projects →"

4. **Contact CTA** — Full-width section
   - "Let's build something." in large type
   - Email button + GitHub link

#### Framer Motion animations
- Hero text: staggered fade-up (each word or line)
- Section entry: fade-up on scroll using `whileInView`
- Keep subtle — no excessive animation

#### Translation keys needed in messages/en.json and messages/de.json
```json
{
  "home": {
    "hero": { "name", "subtitle", "status", "cta" },
    "about": { "title", "body", "link" },
    "projects": { "title", "link" },
    "contact": { "title", "email", "github" }
  }
}
```

---

### 🔲 SESSION 5 — Projects Page + Project Detail
**Goal: Projects listing from Sanity + individual project pages**

#### Projects listing page (`/en/projects`)
- Page header: `[ PROJECTS ]` section label
- Grid of ProjectCard components
- Filter by tag (client-side, no reload)
- Cards: cover image, title, tags, short description, links

#### ProjectCard component
```
┌─────────────────────────────┐
│  [cover image]              │
├─────────────────────────────│
│  PROJECT_01                 │  ← order number in muted mono
│  Project Title              │  ← Space Grotesk 700
│  Short description text     │  ← Inter, muted
│  [tag] [tag] [tag]          │
│  GitHub ↗    Live ↗         │
└─────────────────────────────┘
```
- Hard `1px` border in `--color-border`
- On hover: border color changes to accent (`#2D7EFF`)
- Framer Motion: subtle scale on hover

#### Project detail page (`/en/projects/[slug]`)
- Fetched from Sanity by slug using GROQ
- Full cover image (hero)
- Title, tags, links
- Body content via Portable Text
- Back link: `← All Projects`
- `generateStaticParams` for static generation

#### GROQ queries to use
```javascript
// All projects
`*[_type == "project"] | order(order asc) {
  title, slug, description, tags, coverImage, liveUrl, githubUrl, featured, order
}`

// Single project
`*[_type == "project" && slug.current == $slug][0] {
  title, description, tags, coverImage, liveUrl, githubUrl, body
}`
```

---

### 🔲 SESSION 6 — About Page
**Goal: Personal about page**

#### Sections
1. **Header** — Name + role + TU Dortmund
2. **Bio** — 2-3 paragraphs about background, interests, goals
3. **Skills** — Grouped: Programming, Robotics/Tools, Web Dev, Languages
4. **Education** — TU Dortmund timeline
5. **Experience** — Any internships, projects, research
6. **Contact** — Email, GitHub, LinkedIn

#### Skills display style
Groups as labeled blocks with hard borders, no icons, tag-style items in accent color on hover.

---

### 🔲 SESSION 7 — Easter Eggs
**Goal: Hidden interactive surprises that show personality**

#### Easter egg 1 — Konami Code
- Sequence: ↑ ↑ ↓ ↓ ← → ← → B A
- Trigger: full-screen CRT scanline overlay for 3 seconds
- Implementation: `components/easter-eggs/KonamiCode.jsx` as `'use client'`
- Add to `app/[locale]/layout.jsx`

#### Easter egg 2 — Hidden terminal route
- Route: `/en/secret` (not linked anywhere)  
- Page looks like a terminal
- Content: "system specs" as a person
  ```
  > whoami
  Hritik Biswas — Automation & Robotics Engineer
  > skills --list
  Python, ROS2, MATLAB, Next.js, Sanity...
  > status
  ● AVAILABLE FOR WORK
  > location
  Dortmund, Germany
  ```
- Font: JetBrains Mono throughout
- Typing animation with Framer Motion

#### Easter egg 3 — Click counter on logo
- Click logo 5 times → small accent-colored flash + console.log message
- Low effort, high charm

---

### 🔲 SESSION 8 — i18n Completion
**Goal: All pages fully translated in EN + DE**

#### Checklist
- [ ] All message keys exist in both `en.json` and `de.json`
- [ ] Navbar links translated
- [ ] Project descriptions in Sanity (use Sanity i18n plugin or duplicate fields)
- [ ] Meta tags translated (title, description per page)
- [ ] Date formats localized (German: DD.MM.YYYY)
- [ ] Language switcher tested on every page

#### Sanity i18n approach (simple, no plugin needed at this scale)
Add `title_de` and `description_de` fields alongside English fields in schemas. Query both and select based on locale in the component.

---

### 🔲 SESSION 9 — Performance + SEO
**Goal: Production-ready before deployment**

#### Metadata (per page)
```javascript
// In each page.jsx
export async function generateMetadata({ params }) {
  return {
    title: 'Hritik Biswas — Automation & Robotics',
    description: '...',
    openGraph: { title, description, images },
    twitter: { card: 'summary_large_image' }
  }
}
```

#### Performance checklist
- [ ] All images use `next/image` with width/height
- [ ] Sanity images use `@sanity/image-url` builder
- [ ] No `'use client'` on components that don't need it
- [ ] `generateStaticParams` on all dynamic routes
- [ ] Fonts loaded with `next/font` (already done)

#### SEO checklist
- [ ] `sitemap.js` in app/ (Next.js auto-generates XML)
- [ ] `robots.js` in app/
- [ ] `hreflang` alternate links for EN/DE
- [ ] `/studio` excluded from sitemap and robots

---

### 🔲 SESSION 10 — Deploy to Vercel
**Goal: Live on the internet**

#### Steps
1. Push all code to GitHub: `git push origin main`
2. Go to vercel.com → New Project → Import from GitHub
3. Select `hritikbiswas5/portfolio`
4. Framework preset: Next.js (auto-detected)
5. Add environment variables:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_API_TOKEN=your-token
   ```
6. Deploy
7. Add CORS origin in Sanity manage → API → CORS Origins:
   - `https://your-vercel-url.vercel.app`
   - Your custom domain if you have one
8. Test all pages and both locales on live URL

#### Custom domain (optional)
- Buy domain or use TU student resources
- Add in Vercel → Project Settings → Domains
- Update Sanity CORS origins with new domain

---

## Git Commit Convention

Use this format for every commit:
```
feat: add projects page with Sanity integration
fix: resolve hydration mismatch in locale layout
style: update navbar active state styling
chore: add sitemap and robots files
```

Commit after every completed session — never commit broken code.

---

## Common Errors & Fixes

| Error | Likely cause | Fix |
|---|---|---|
| Hydration mismatch on `lang` attribute | Missing `setRequestLocale(locale)` | Add it as first line in layout function |
| `Module not found: next-intl` | Package not installed | `npm install next-intl` |
| Sanity Studio blank/error | `.env.local` not filled | Run `npx sanity init` and copy projectId |
| `params` is a Promise error | Next.js 15 change | Always `await params` before destructuring |
| Font variables not applying | Geist fonts overriding | Remove all Geist imports from any layout file |
| GROQ returns null | Wrong field name or slug | Check schema field names match query |
| Vercel build fails | TypeScript errors in .ts files | Delete any `.ts` files, use `.js` only |

---

## Message Budget (Campus-KI GPT-5.3)

100 messages per hour. Estimated usage:

| Session | Task | Est. messages |
|---|---|---|
| ✅ 1 | Scaffold | ~63 used |
| 2 | Sanity init + schemas | 5–8 |
| 3 | Navbar + layout | 5–8 |
| 4 | Home page | 8–10 |
| 5 | Projects page | 8–10 |
| 6 | About page | 5–6 |
| 7 | Easter eggs | 4–5 |
| 8 | i18n completion | 4–5 |
| 9 | SEO + performance | 4–5 |
| 10 | Deploy | 3–4 |

**Always plan prompts in Claude before sending to OpenCode.**  
**Use GPT-5 mini to verify files before and after each session.**

---

## Resources

- Next.js 15 docs: https://nextjs.org/docs
- next-intl v4 docs: https://next-intl.dev/docs
- Sanity docs: https://www.sanity.io/docs
- Sanity + Next.js: https://www.sanity.io/docs/nextjs
- Tailwind v4 docs: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion
- GROQ cheat sheet: https://www.sanity.io/docs/groq-cheat-sheet
- Vercel deploy: https://vercel.com/docs/deployments

---

*Last updated: Session 1 complete. Next: Session 2 — Sanity Init.*

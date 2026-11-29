# AGENTS.md

Personal portfolio for Hritik Biswas.
Stack: Next.js 16 App Router · TypeScript · Tailwind CSS v4 · Sanity v3 · next-intl v4 (EN + DE) · Framer Motion · Vercel.

## Reference docs (read when relevant, not every task)

- `DESIGN.md` — read before any UI work. Source of truth for tokens and visual rules.
- `PRODUCT.md` — audience, brand personality, anti-references.
- `docs/` — architecture, roadmap, and CMS schema. Read only when a task touches them.

## Content ownership

- Sanity owns all portfolio content (projects, experience, education, bio, SEO). Never hardcode it in JSX.
- `messages/en.json` and `messages/de.json` own all UI strings. Every new string goes in both.
- React owns presentation only. Components render props; they do not define content.
- All GROQ lives in `lib/queries.js` as named exports. No inline queries elsewhere.
- Pages fetch data. Components never fetch their own content.

## Conventions

- Server Components by default. Client Components only for interactivity, state, animation, or browser APIs.
- `params` is a Promise. Always `await` it.
- `setRequestLocale(locale)` is the first statement in every locale layout and page.
- Middleware is `proxy.js`, not `middleware.js`. Do not replace it.
- New files are TypeScript. Do not convert existing JS files unless the task says so.
- Match the existing style, naming, and structure. Reuse before creating.

## Implementation rules

- The Build agent implements directly. Sub-agents are for review only.
- Touch only the files the task needs. Report unrelated problems instead of fixing them.
- Renames, moves, and deletions are allowed when the task requires them. List each one in the report.
- Dependencies: prefer platform features and existing packages. A new dependency is allowed when it clearly beats the alternative. Name it and the reason in the report. Never bump existing versions.
- No TODOs, placeholders, `console.log`, unused imports, or dead code.
- Do not edit documentation files unless the task asks.

## Skills

Load by task. Do not load skills that don't match.

| Task | Load |
|---|---|
| Any UI, layout, or visual work | `impeccable`, `industrial-brutalist-ui` |
| Routing, pages, layouts, metadata, data fetching | `nextjs` |
| Sanity schemas, GROQ, Studio | `sanity-best-practices` |
| Tailwind, shadcn components | `tailwind-v4-shadcn` |
| Animation | `framer-motion-animator` |
| Performance, bundle, rendering | `vercel-react-best-practices` |

## Documentation Lookup

- For Next.js 16, Tailwind v4, next-intl v4, Sanity v3, or Framer Motion APIs, check current docs with Context7 before implementing: call `context7.resolve-library-id`, then `context7.query-docs` with the returned library ID.
- Docs are reference only. Never add dependencies or change architecture based on them without explicit instruction.

## Sanity MCP

- Use the Sanity MCP to inspect the live schema and content when working on GROQ queries or content rendering.
- Read-only by default. Never create, patch, publish, or delete documents or change schemas through the MCP unless the task explicitly says so.
- Sanity content is owned by the maintainer: report content problems instead of fixing them.
- All GROQ queries used by the app still live only in `lib/queries.js`. Queries run through the MCP are for inspection only.

## After every implementation

1. Run lint and type check. Run `next build` once per batch of work, not per edit.
2. Run the `reviewer` sub-agent after any code change.
3. Run the `visual-reviewer` sub-agent only if rendered UI changed. It tests both `/en` and `/de`.
4. Fix every Critical Issue and re-run the reviewer. If you disagree with a finding, report it as an open disagreement. Never dismiss it.
5. A task is not done while the verdict is FAIL or a Critical Issue is open.
6. After the `visual-reviewer` finishes, delete everything inside `review/` but keep the folder. Never commit its contents.

## Report format

Keep it short:

- **Summary** — what changed, in 1–3 sentences.
- **Files** — created, modified, renamed, deleted.
- **Review** — reviewer and visual-reviewer verdicts, verbatim.
- **Assumptions** — only if any.
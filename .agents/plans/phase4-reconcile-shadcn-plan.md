# Phase 4 — Reconcile shadcn/ui with Portfolio Design System

## Summary

Rewrite two files to reconcile the shadcn/ui installation with the portfolio design system:

- app/globals.css
- components/ui/button.tsx

The goal is to map shadcn semantic tokens to portfolio design tokens, remove oklch values and unwanted radii, and provide a button primitive that uses portfolio tokens and respects the design constraints.

## Files to modify

1. app/globals.css
2. components/ui/button.tsx

Only these two files are touched.

## Goals

- Ensure all shadcn semantic tokens resolve to portfolio tokens.
- Remove oklch color values and any dark-mode variable overrides that conflict with the portfolio.
- Enforce global radius and border rules to match DESIGN.md and project constraints.
- Provide a button implementation that uses cva and portfolio tokens only, avoids dark: variants and rounded-* utilities, and matches the required variants.

## Implementation plan

### Step A — app/globals.css

- Replace the file contents with a curated, minimal file that:
  - Imports `tw-animate-css` and `shadcn/tailwind.css`.
  - Declares portfolio tokens under `:root` (hex values for bg, surface, border, text, muted, accent, accent-dim, danger).
  - Declares shadcn semantic tokens mapped to the portfolio values (e.g., `--background`, `--foreground`, `--card`, `--primary`, etc.).
  - Adds an `@theme inline` block that maps both portfolio tokens and shadcn semantic tokens to `--color-*` variables.
  - Removes all `oklch(...)` values and `.dark` overrides.
  - Sets `--radius: 0px` and sets `--radius-*` variables to 0 inside `@theme inline`.
  - Enforces `border-radius: 0 !important` on the universal selector and ensures `box-sizing` and base font rules.
  - Adds an `@layer base` block that applies `border-border` and `bg-background text-foreground` using the tokenized classes.

### Step B — components/ui/button.tsx

- Overwrite existing file with the provided Button implementation using:
  - `@base-ui/react/button` as ButtonPrimitive
  - `class-variance-authority` (cva) for variants
  - `cn()` utility for class merging
- Ensure the cva configuration:
  - No `rounded-*` classes anywhere
  - No `dark:` variants
  - Use portfolio token names only: `accent`, `border`, `text`, `muted`, `bg`, `danger` in the cva variants
  - Variants: `primary`, `secondary`, `ghost`, `danger`
  - Size variants: default, sm, lg, icon (no rounded sizes)
- Export `Button` and `buttonVariants`

## Verification checklist (post-change)

- [ ] app/globals.css contains no `oklch()` values
- [ ] `--radius` is `0px` in app/globals.css
- [ ] universal selector has `border-radius: 0 !important`
- [ ] `@theme inline` maps shadcn semantics to portfolio tokens
- [ ] components/ui/button.tsx contains no `rounded-*` classes
- [ ] components/ui/button.tsx contains no `dark:` variants
- [ ] components/ui/button.tsx references only portfolio tokens (accent, border, text, muted, bg, danger)
- [ ] No files other than the two listed were modified

## Risks & mitigations

- Case-sensitivity: repository runs on Windows (case-insensitive). Overwriting `components/ui/Button.tsx` vs `button.tsx` must be treated as the same file. Implementer should use the exact path the project expects; the plan uses `components/ui/button.tsx` per instruction and the implementer must ensure it overwrites the existing Button file if necessary.
- Shadcn dependent components expect semantic tokens and radius variables; the `@theme inline` mapping ensures downstream components continue to resolve.

## Assumptions

- `cn()` utility exists at `@/lib/utils`.
- `class-variance-authority` and `@base-ui/react/button` are already installed and compatible.
- The codebase uses Tailwind with `@theme inline` semantics and supports `@custom-variant` and `@layer base` usage.

## Deliverable

- A single markdown plan file saved at `.agents/plans/phase4-reconcile-shadcn-plan.md` describing the exact edits to be applied by a build agent.


---

End of plan.

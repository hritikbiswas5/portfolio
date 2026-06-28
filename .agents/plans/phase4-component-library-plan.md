PHASE 4 — COMPONENT LIBRARY IMPLEMENTATION PLAN
Neo‑Brutalist Cyber‑Industrial Portfolio

Goal
Build a reusable UI component system that implements the design system defined in DESIGN.md and can assemble all current and future portfolio pages.

The component library must:

• strictly follow the design constraints in DESIGN.md
• remain CMS‑driven and reusable
• prioritize server components where possible
• keep client JS minimal
• integrate safely with shadcn/ui without allowing it to control visual styling

The homepage design is used only to extract reusable components — not to implement the homepage itself.

---------------------------------------------------------------------

UI LIBRARY STRATEGY

The project integrates shadcn/ui and neobrutalism.dev carefully.

shadcn/ui
Used primarily for:

• accessibility primitives
• keyboard navigation
• focus management
• dialog / popover / menu infrastructure
• unstyled behavioral components

shadcn components must always be **wrapped and visually overridden** to comply with DESIGN.md.

neobrutalism.dev
Used selectively **only when a component naturally matches the approved design language**.

It may provide:

• structural brutalist patterns
• reference implementations

However it must **never dictate the visual style**.

Final rule:

• DESIGN.md is the single source of truth for visual styling
• shadcn/ui provides accessibility and behavior
• neobrutalism.dev may provide inspiration or patterns
• custom components implement the design system

---------------------------------------------------------------------

COMPONENT INVENTORY

Components are grouped into:

• Layout components
• UI primitives
• Section components
• Shared functionality

---------------------------------------------------------------------

LAYOUT COMPONENTS

These define structural layout patterns shared across pages.

All layout components should be **Server Components**.

---------------------------------------------------------------------

Container

Purpose
Defines the primary content container.

Responsibilities

• max‑width: 1440px
• horizontal padding
• center alignment
• grid container parent

Props

• children
• className

Reuse

All pages and sections.

Implementation

Custom component.

---------------------------------------------------------------------

Section

Purpose

Standardized section wrapper implementing the structural layout rules from DESIGN.md.

Responsibilities

• border‑top divider
• border‑bottom divider
• vertical spacing
• grid alignment

Props

• id
• children
• className

Server Component

Reuse

Every major page section.

Implementation

Custom component.

---------------------------------------------------------------------

Grid

Purpose

A lightweight wrapper around the project's 12‑column responsive grid system. It should remain simple and avoid becoming a general‑purpose layout engine.

Responsibilities

• enforce consistent grid structure
• support responsive column layouts

Props

• columns
• children
• className

Server Component

Reuse

Complex layouts across the site.

Implementation

Custom.

---------------------------------------------------------------------

UI PRIMITIVES

These are the core building blocks used throughout the site.

---------------------------------------------------------------------

Button

Purpose

Primary interactive element.

Variants

• primary
• secondary
• link

Props

• variant
• children
• href
• onClick
• className

Component Type

Client Component

Implementation

Wrap shadcn Button for accessibility but fully override styles to comply with DESIGN.md.

Reuse

Global.

---------------------------------------------------------------------

TechnologyTag

Purpose

Technology tags.

Example

[ ROS2 ]

Props

• label

Server Component

Implementation

Custom component.

Reuse

Project cards, tech snapshots, blog tags.

---------------------------------------------------------------------

Divider

Purpose

Structural horizontal divider.

Rules

• 1px border only
• uses border token

Props

• className

Server Component

Reuse

Many layouts.

Implementation

Custom.

---------------------------------------------------------------------

LinkArrow

Purpose

Link pattern with ASCII directional arrow.

Example

View Project >>>

Props

• href
• children

Server Component

Reuse

Cards and section links.

Implementation

Custom.

---------------------------------------------------------------------

SectionLabel

Purpose

Terminal‑style label.

Example

[ PROJECTS ]

Props

• label

Server Component

Reuse

Section headers.

Implementation

Custom.

---------------------------------------------------------------------

SectionHeader

Purpose

Reusable section header block.

Structure

[ LABEL ]
TITLE
divider
optional description

Props

• label
• title
• description

Server Component

Reuse

All major page sections.

Implementation

Custom.

---------------------------------------------------------------------

MetadataStrip

Purpose

Terminal‑style metadata row.

Example

[ STATUS: AVAILABLE ] · [ LOC: DORTMUND ]

Props

• items: string[]

Server Component

Reuse

Hero and section headers.

Implementation

Custom.

---------------------------------------------------------------------

ProjectCard

Purpose

Reusable project preview card.

Structure

image
divider
title
description
tags
status + link

Props

• title
• description
• image
• tags
• status
• href

Server Component

Implementation

Custom.

Reuse

Homepage and Projects page.

Location

components/ui

---------------------------------------------------------------------

SECTION COMPONENTS

These are reusable sections composed from UI primitives.

They represent higher‑level layout patterns extracted from the homepage.

---------------------------------------------------------------------

HeroSection

Purpose

Homepage hero layout.

Structure

Left column
display heading

Right column
subheading
description
CTA

Bottom row
metadata strip

Props

• title
• subtitle
• description
• cta
• metadata

Server Component

Reuse

Homepage only.

Implementation

Custom.

---------------------------------------------------------------------

FocusGrid

Purpose

Terminal‑style three‑column status grid.

Columns

• Building
• Learning
• Looking For

Props

• items[]

Server Component

Reuse

Homepage.

Implementation

Custom.

---------------------------------------------------------------------

ProjectGrid

Purpose

Grid layout for project cards.

Responsibilities

• responsive layout
• equal height rows

Props

• projects[]

Server Component

Reuse

Projects page and homepage.

Implementation

Custom.

---------------------------------------------------------------------

TechSnapshot

Purpose

Dense technical tag cloud.

Responsibilities

• display large collection of technology tags
• maintain rectangular bordered tag format

Props

• tags[]

Server Component

Reuse

Homepage and About page.

Implementation

Custom.

---------------------------------------------------------------------

Footer

Purpose

Global footer layout.

Structure

Left
copyright

Right
social links

Props

• socialLinks

Server Component

Reuse

All pages.

Implementation

Custom.

---------------------------------------------------------------------

Navbar

Purpose

Primary navigation bar.

Responsibilities

• navigation links
• active route indication
• language switcher
• scroll state behavior

Props

• locale
• links

Client Component

Implementation

Use shadcn navigation primitives for accessibility but override styling.

Reuse

Global navigation.

---------------------------------------------------------------------

SHARED FUNCTIONALITY

These components support cross‑section behavior.

---------------------------------------------------------------------

MotionReveal

Purpose

Standardized section entry animation.

Animation

opacity: 0 → 1
y: 20 → 0
duration: 0.4s

Props

• children

Client Component

Implementation

Framer Motion wrapper.

Reuse

All sections where motion is applied.

Must respect prefers‑reduced‑motion.

---------------------------------------------------------------------

LanguageSwitcher

Purpose

Locale toggle for internationalization.

Props

• locale

Client Component

Reuse

Navbar.

Implementation

Custom.

---------------------------------------------------------------------

COMPONENT DIRECTORY STRUCTURE

The structure is intentionally minimal and aligned with the project architecture.

components/

layout/
Container.tsx
Section.tsx
Grid.tsx
Navbar.tsx
Footer.tsx

ui/
Button.tsx
TechnologyTag.tsx
Divider.tsx
LinkArrow.tsx
SectionLabel.tsx
SectionHeader.tsx
MetadataStrip.tsx
ProjectCard.tsx

sections/
HeroSection.tsx
FocusGrid.tsx
ProjectGrid.tsx
TechSnapshot.tsx

---------------------------------------------------------------------

SERVER VS CLIENT COMPONENT STRATEGY

Server Components

• Container
• Section
• Grid
• TechnologyTag
• Divider
• LinkArrow
• SectionLabel
• SectionHeader
• MetadataStrip
• ProjectCard
• HeroSection
• FocusGrid
• ProjectGrid
• TechSnapshot
• Footer

Client Components

• Button
• Navbar
• LanguageSwitcher
• MotionReveal

Most rendering occurs on the server to maximize performance.

---------------------------------------------------------------------

IMPLEMENTATION ROADMAP

Phase 4 should focus exclusively on building the reusable component library.

Recommended order:

Step 1 — Core Layout

Container
Section
Grid

Step 2 — Structural UI primitives

Divider
SectionLabel
SectionHeader
MetadataStrip

Step 3 — Interaction primitives

Button
LinkArrow
Tag

Step 4 — Navigation

Navbar
LanguageSwitcher

Step 5 — Card components

ProjectCard

Step 6 — Section components

HeroSection
FocusGrid
TechSnapshot
ProjectGrid

Step 7 — Global UI

Footer

Step 8 — Motion support

MotionReveal

After Phase 4 completion, the project should have a complete reusable UI component system that strictly follows DESIGN.md.

---------------------------------------------------------------------

RISKS AND LIMITATIONS

Design Constraint Mismatch

shadcn components include rounded corners and shadows by default, which violate the design system.

Mitigation

Wrap and override all styles.

---------------------------------------------------------------------

Primitive Duplication

Both shadcn/ui and neobrutalism.dev include primitives such as buttons or cards.

Mitigation

Only canonical primitives defined in components/ui should be used.

---------------------------------------------------------------------

Style Leakage

Utility classes introduced by external libraries may violate design constraints.

Mitigation

Ensure all components enforce:

• border radius = 0
• no shadows
• no gradients
• tokenized colors

---------------------------------------------------------------------

Bundle Size

Importing unnecessary shadcn components increases bundle size.

Mitigation

Install only the primitives actually required.

---------------------------------------------------------------------

PHASE 4 COMPLETION CRITERIA

Phase 4 is complete when:

• all components in the component inventory exist
• components reference only design tokens
• no disallowed styling patterns appear
• components follow server/client architecture rules
• accessibility standards are met

---------------------------------------------------------------------

PHASE 5 VALIDATION STEP

Phase 5 should begin by assembling the **Homepage using the completed component library**.

This validates:

• component composability
• layout correctness
• design system completeness

Only after the homepage successfully composes from the component library should the remaining pages be implemented.
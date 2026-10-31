# Hritik Biswas --- Portfolio Development Plan

> **Project:** Personal Portfolio Website\
> **Primary Goal:** Build a modern, maintainable portfolio that
> accurately represents my experience, projects, and technical
> capabilities while remaining easy to extend throughout my career.

------------------------------------------------------------------------

# Vision

Build a portfolio that is:

-   Professional for recruiters and hiring managers
-   Technically representative of my engineering skills
-   Easy to maintain as my career progresses
-   Fast, accessible, and responsive
-   Content-driven through Sanity CMS
-   Scalable without requiring architectural rewrites

The portfolio should evolve primarily through content updates rather
than code changes.

------------------------------------------------------------------------

# Project Goals

## Primary Goals

-   Present my professional profile clearly
-   Showcase engineering projects through detailed case studies
-   Highlight education and professional experience
-   Support English and German
-   Manage content through Sanity CMS
-   Deploy on Vercel with minimal maintenance

## Secondary Goals

-   Publish technical blog posts
-   Improve SEO
-   Add tasteful interactions and animations
-   Continuously improve without changing the architecture

------------------------------------------------------------------------

# Guiding Principles

-   Content first
-   React is presentation
-   Reusable components
-   Single source of truth
-   Maintainability over cleverness
-   Progressive enhancement


------------------------------------------------------------------------

# Technology Stack

  Category               Technology
  ---------------------- ----------------------
  Framework              Next.js 16
  Language               TypeScript
  Styling                Tailwind CSS v4
  CMS                    Sanity v3
  Internationalization   next-intl v4
  Animation              Framer Motion
  Deployment             Vercel

------------------------------------------------------------------------

# Design Philosophy

## Style

Neo-Brutalist Cyber-Industrial

## Design Principles

-   Structural precision
-   Hard edges
-   Strong typography
-   Functional hierarchy
-   Engineering-inspired layouts

## Core Design Rules

-   Maximum border radius: 2px
-   Avoid visible gradient-based visual styling. CSS gradients (e.g. repeating-linear-gradient) may be used as implementation techniques for subtle engineering textures, grids, masks, or other non-decorative effects, provided they do not read as visible gradients.
-   Avoid decorative drop shadows. Extremely subtle shadows may be used only when necessary to establish depth between overlapping surfaces.     Shadows should never become a visual feature.
-   No glow effects
-   Borders define structure
-   Motion supports usability

------------------------------------------------------------------------

# Project Scope

## Included

-   Personal portfolio
-   Project showcase
-   Experience
-   Education
-   Sanity CMS
-   Responsive design
-   English and German localization
-   Blog foundation
-   SEO
-   Performance optimization

## Out of Scope (Initial Release)

-   Authentication
-   User accounts
-   Comments
-   Search
-   Analytics dashboard
-   Custom admin interface

------------------------------------------------------------------------

# Success Criteria

The project is successful when it:

-   Clearly communicates my professional profile
-   Is responsive and accessible
-   Is content-driven
-   Is production ready
-   Can be maintained without architectural changes

------------------------------------------------------------------------

# Development Roadmap

## Phase 1 --- Foundation

### Goal

Establish a stable technical foundation.

### Deliverables

-   Initialize the project
-   Configure Next.js and core tooling
-   Configure internationalization
-   Configure Sanity Studio
-   Prepare repository structure
-   Complete project documentation

### Completion

-   Stable development environment
-   Documentation complete
-   Ready for CMS implementation

------------------------------------------------------------------------

## Phase 2 --- Content Architecture

### Goal

Build the CMS before building the interface.

### Deliverables

-   Design content model
-   Implement schemas
-   Configure Studio
-   Seed initial content
-   Validate relationships

### Completion

-   CMS operational
-   Content model finalized
-   Ready for design

------------------------------------------------------------------------

## Phase 3 --- Design

### Goal

Finalize the complete UI before implementation.

### Deliverables

-   Desktop designs
-   Mobile designs
-   Design review
-   Component inventory

### Completion

-   Designs approved
-   Ready for development

------------------------------------------------------------------------

## Phase 4 --- Component Library

### Goal

Build reusable UI components.

### Deliverables

-   Layout components
-   UI primitives
-   Section components
-   Shared functionality

### Completion

-   Reusable component library complete

------------------------------------------------------------------------

## Phase 5 --- Core Pages

### Goal

Assemble the portfolio using reusable components.

### Deliverables

-   Home
-   Projects
-   Project Details
-   About
-   Blog foundation

### Completion

-   Core portfolio complete
-   CMS integrated

------------------------------------------------------------------------

## Phase 6 --- Internationalization

### Goal

Complete multilingual support.

### Deliverables

-   UI translations
-   Localized CMS content
-   Locale testing

### Completion

-   English and German fully functional

------------------------------------------------------------------------

## Phase 7 --- Production Readiness

### Goal

Prepare the portfolio for launch.

### Deliverables

-   Performance optimization
-   Accessibility review
-   SEO implementation
-   Cross-device testing

### Completion

-   Production-ready build

------------------------------------------------------------------------

## Phase 8 --- Deployment

### Goal

Deploy the portfolio publicly.

### Deliverables

-   Production deployment
-   Environment configuration
-   Final verification

### Completion

-   Public website available
-   Stable production environment

------------------------------------------------------------------------

## Phase 9 --- Continuous Improvement

### Content

-   Publish blog posts
-   Add new projects
-   Expand case studies

### Features

-   Search
-   Analytics
-   RSS
-   Reading time

### Technical

-   Performance improvements
-   Accessibility improvements
-   Component refinements

------------------------------------------------------------------------

# Milestones

  Milestone   Outcome
  ----------- -------------------------------
  M1          Foundation complete
  M2          CMS complete
  M3          Design approved
  M4          Component library complete
  M5          Core pages complete
  M6          Internationalization complete
  M7          Production ready
  M8          Portfolio deployed
  M9          Continuous improvement begins

------------------------------------------------------------------------

# Future Enhancements

Potential additions after the initial release:

-   Technical blog
-   Additional languages
-   Interactive demonstrations
-   Research publications
-   Robotics simulations
-   Downloadable resources

------------------------------------------------------------------------

# Final Notes

This document defines **what** should be built and **in what order**.

Implementation standards, architecture, and CMS structure are documented
separately in:

-   `ARCHITECTURE.md`
-   `Portfolio_schema_structure.md`
-   `OPENCODE_GUIDELINES.md`

The roadmap should remain stable over time while allowing future
enhancements to be added without changing the overall project direction.

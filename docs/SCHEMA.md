# **Portfolio CMS Architecture**

**Purpose**

This document defines the content architecture of the portfolio website before implementation.

It serves as the single source of truth for all Sanity schemas, ensuring the CMS remains consistent, scalable, and easy to maintain.

**Principles**

* One document \= One concept.  
* React controls presentation.  
* Sanity controls content.  
* Every piece of content has one owner.  
* No duplicated content across schemas.

---

# **Data Type Conventions**

| Type | Description |
| ----- | ----- |
| String | Short text |
| Text | Long plain text |
| Portable Text | Rich text editor |
| Boolean | True / False |
| Number | Numeric values |
| Date | Date values |
| URL | External links |
| Image | Sanity Image |
| File | Uploaded files (Resume, PDFs) |
| Array | List of values |
| Reference | Link to another document |
| Enum | Predefined selectable options |

---

# **Schema 1 — Site Settings**

**Type:** Singleton

## **Purpose**

Stores all global content shared across the website. Every page should read common information from this document instead of duplicating it.

---

## **Identity**

* Full Name  
* Preferred Name  
* Professional Title  
* Short Tagline  
* Current Status  
* Location  
* Profile Photo

---

## **Contact**

* Email  
* GitHub  
* LinkedIn  
* Resume (PDF)

---

## **Professional Status**

* Availability  
* Employment Type  
* Looking For

---

## **Social Links**

* GitHub  
* LinkedIn

---

## **Areas of Interest**

**Type:** Array

---

## **SEO**

Global SEO only.

* Site Title  
* Site Description  
* Keywords  
* Default Open Graph Image

---

## **Footer**

* Footer Text  
* Copyright

---

## **Localization**

* Default Language  
* Supported Languages

---

## **Relationships**

Site Settings

│

├── Navbar

│     └── Name

│

├── Home

│     ├── Professional Title

│     ├── Tagline

│     ├── Status

│     └── Location

│

├── Footer

│     ├── Footer Text

│     └── Social Links

│

├── Contact Page

│     ├── Email

│     ├── GitHub

│     └── Resume

│

├── Metadata

│     ├── SEO

│     └── Open Graph

│

└── Structured Data (JSON-LD)

---

# **Schema 2 — Home**

**Type:** Singleton

## **Purpose**

Controls the unique content of the landing page.

It does **not** own global information, projects, education or experience. Those are referenced from their own schemas.

---

## **Hero**

* Hero Heading  
* Hero Subheading  
* Hero Description  
* Primary CTA Label  
* Primary CTA Link

---

## **Current Focus**

* Building  
* Learning  
* Looking For

---

## **About Preview**

* Section Title  
* Preview Text  
* Button Label

---

## **Technical Snapshot**

**Type:** Array

Highlighted technologies shown on the homepage.

---

## **Featured Projects**

* Section Title  
* Section Description

Projects are automatically fetched where:

featured \== true

---

## **Contact CTA**

* Heading  
* Description  
* Button Label

---

## **SEO**

Homepage-specific SEO only.

* Title  
* Description  
* Open Graph Image (Optional)

---

## **Relationships**

Home

│

├── Hero

│

├── Current Focus

│

├── About Preview

│

├── Featured Projects

│        │

│        ▼

│    Project Documents

│

├── Technical Snapshot

│

└── Contact CTA

---

# **Schema 3 — Project**

**Type:** Document

## **Purpose**

Represents one engineering project.

A project should explain what was built, why it was built, how it was built and what was learned.

---

## **Basic Information**

* Title  
* Slug  
* Short Description  
* Featured  
* Order  
* Status

---

## **Overview**

* Overview  
* Problem Statement

---

## **Technical Details**

* Technologies (Array)  
* Role  
* Team Size  
* Duration

---

## **Case Study**

**Type:** Portable Text

Suggested structure:

* Background  
* Problem  
* Architecture  
* Implementation  
* Challenges  
* Results  
* Lessons Learned

The H2 headings of the Portable Text define the display rows of the project
detail page: every H2 becomes a row title and the blocks up to the next H2
form the row body. Content before the first H2 renders as an intro row under
the generic "Case Study" title.

---

## **Media**

* Cover Image  
* Gallery (array of images and short videos; each item has a localized alt or description, an optional localized caption, and — for videos — an optional poster image)

---

## **Links**

* GitHub  
* Live Demo  
* Documentation  
* Publication

---

## **Classification**

* Category (Enum)  
* Year

---

## **Skills Demonstrated**

**Type:** Array

---

## **SEO**

* Title  
* Description  
* Open Graph Image

---

## **Relationships**

Project

│

├── Project Card

│     ├── Title

│     ├── Short Description

│     ├── Cover Image

│     └── Technologies

│

├── Home

│     └── featured \== true

│

└── Project Detail

      ├── Case Study

      ├── Gallery

      ├── Links

      └── Classification

---

# **Schema 4 — Experience**

**Type:** Document

## **Purpose**

Represents one professional role.

---

## **Basic Information**

* Company  
* Position  
* Employment Type  
* Location

---

## **Timeline**

* Start Date  
* End Date  
* Current Role

---

## **Summary**

* Short Summary

---

## **Experience Narrative**

**Type:** Portable Text

Suggested structure:

* Responsibilities  
* Technologies  
* Challenges  
* Achievements  
* Impact  
* Lessons Learned

---

## **Technologies**

**Type:** Array

---

## **Skills Developed**

**Type:** Array

---

## **Achievements**

**Type:** Portable Text

---

## **Relationships**

Experience

│

├── About Page

│

├── Timeline

│

├── Resume

│

└── Home (Optional)

---

# **Schema 5 — Education**

**Type:** Document

## **Purpose**

Represents one educational qualification.

---

## **Basic Information**

* Institution  
* Degree  
* Program  
* Location  
* Institution Website

---

## **Timeline**

* Start Date  
* End Date  
* Currently Studying

---

## **Overview**

**Type:** Portable Text

---

## **Academic Focus**

**Type:** Array

Areas of Study

---

## **Key Projects**

**Type:** Reference\<Project\[\]\>

Do not duplicate project information.

Reference Project documents.

---

## **Thesis**

* Thesis Title  
* Thesis Summary  
* Supervisor

---

## **Technologies Learned**

**Type:** Array

---

## **Language of Instruction**

* Language

---

## **Relationships**

Education

│

├── About Page

│

├── Timeline

│

├── Home (Optional)

│

└── Linked Projects

---

# **Schema 6 — About**

**Type:** Singleton

## **Purpose**

Stores the unique content of the About page.

It does **not** own global identity or contact information, experience or education. Those are read from their own schemas.

---

## **Content**

* Page Title
* Bio (Portable Text)

---

## **SEO**

About-page-specific SEO only.

* Title
* Description

---

## **Relationships**

About

│

└── About Page

    ├── Header (Page Title)

    ├── Intro (Bio)

    ├── Experience

    │     └── Experience Documents

    └── Education

          └── Education Documents

---

# **Architecture Summary**

Site Settings (Singleton)

│

├── Global Identity

├── Contact

├── Professional Status

├── Social Links

├── SEO

├── Footer

└── Localization

About (Singleton)

│

├── Page Title

├── Bio

└── SEO

Home (Singleton)

│

├── Hero

├── Current Focus

├── About Preview

├── Technical Snapshot

├── Featured Projects

├── Contact CTA

└── SEO

Project (Document)

│

├── Basic Information

├── Overview

├── Technical Details

├── Case Study

├── Media

├── Links

├── Classification

├── Skills Demonstrated

└── SEO

Experience (Document)

│

├── Basic Information

├── Timeline

├── Summary

├── Experience Narrative

├── Technologies

├── Skills Developed

└── Achievements

Education (Document)

│

├── Basic Information

├── Timeline

├── Overview

├── Academic Focus

├── Key Projects

├── Thesis

├── Technologies Learned

└── Language of Instruction

---

## **Guiding Principles**

1. Every piece of content has one owner.  
2. React is responsible for presentation.  
3. Sanity is responsible for content.  
4. Avoid duplicating information across schemas.  
5. Keep schemas simple, extensible, and content-driven.  
6. New fields should only be added when a real content requirement exists.
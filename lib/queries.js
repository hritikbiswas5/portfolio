// All visitor-facing text is stored as { en, de } objects
// (see studio/schemas/objects/localized.js). Every query below resolves the
// requested locale with coalesce(field[$locale], field.en) and projects the
// result back under the original field name, so consumers keep receiving the
// same flat shapes as before: plain strings, plain text and plain Portable
// Text arrays. Untranslated (English-only) values fall back to English.

export const homeQuery = `*[_type == "home"][0]{
  "heroHeading": coalesce(heroHeading[$locale], heroHeading.en),
  "heroSubheading": coalesce(heroSubheading[$locale], heroSubheading.en),
  "heroDescription": coalesce(heroDescription[$locale], heroDescription.en),
  "primaryCtaLabel": coalesce(primaryCtaLabel[$locale], primaryCtaLabel.en),
  primaryCtaLink,
  "building": coalesce(building[$locale], building.en),
  "learning": coalesce(learning[$locale], learning.en),
  "lookingFor": coalesce(lookingFor[$locale], lookingFor.en),
  "aboutTitle": coalesce(aboutTitle[$locale], aboutTitle.en),
  "aboutPreview": coalesce(aboutPreview[$locale], aboutPreview.en),
  "aboutButtonLabel": coalesce(aboutButtonLabel[$locale], aboutButtonLabel.en),
  technicalSnapshot,
  "featuredProjectsTitle": coalesce(featuredProjectsTitle[$locale], featuredProjectsTitle.en),
  "featuredProjectsDescription": coalesce(featuredProjectsDescription[$locale], featuredProjectsDescription.en),
  "contactHeading": coalesce(contactHeading[$locale], contactHeading.en),
  "contactDescription": coalesce(contactDescription[$locale], contactDescription.en),
  "contactButtonLabel": coalesce(contactButtonLabel[$locale], contactButtonLabel.en),
  "seoTitle": coalesce(seoTitle[$locale], seoTitle.en),
  "seoDescription": coalesce(seoDescription[$locale], seoDescription.en),
  seoImage
}`

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  fullName,
  "professionalTitle": coalesce(professionalTitle[$locale], professionalTitle.en),
  "tagline": coalesce(tagline[$locale], tagline.en),
  "status": coalesce(status[$locale], status.en),
  location,
  profilePhoto,
  "profilePhotoUrl": profilePhoto.asset->url,
  "areasOfInterest": areasOfInterest[] { "value": coalesce(@[$locale], @.en) },
  siteTitle,
  "siteDescription": coalesce(siteDescription[$locale], siteDescription.en),
  defaultOgImage,
  github,
  linkedin,
  email,
  "footerText": coalesce(footerText[$locale], footerText.en),
  copyright,
  "resume": resume.asset->url,
  "ogImageUrl": defaultOgImage.asset->url,
}`

export const aboutQuery = `*[_type == "about"][0]{
  "pageTitle": coalesce(pageTitle[$locale], pageTitle.en),
  "bio": coalesce(bio[$locale], bio.en),
  "seoTitle": coalesce(seoTitle[$locale], seoTitle.en),
  "seoDescription": coalesce(seoDescription[$locale], seoDescription.en)
}`

export const experienceListQuery = `*[_type == "experience"]
| order(startDate desc, currentRole desc){
  _id,
  company,
  "position": coalesce(position[$locale], position.en),
  employmentType,
  location,
  startDate,
  endDate,
  currentRole,
  "summary": coalesce(summary[$locale], summary.en),
  "narrative": coalesce(narrative[$locale], narrative.en),
  technologies,
  skillsDeveloped,
  "achievements": coalesce(achievements[$locale], achievements.en)
}`

export const educationListQuery = `*[_type == "education"]
| order(startDate desc){
  _id,
  institution,
  institutionWebsite,
  location,
  "degree": coalesce(degree[$locale], degree.en),
  "program": coalesce(program[$locale], program.en),
  startDate,
  endDate,
  currentlyStudying,
  "overview": coalesce(overview[$locale], overview.en),
  "academicFocus": academicFocus[] { "value": coalesce(@[$locale], @.en) },
  "keyProjects": keyProjects[]-> { "slug": slug.current, "title": coalesce(title[$locale], title.en) },
  "thesisTitle": coalesce(thesisTitle[$locale], thesisTitle.en),
  "thesisSummary": coalesce(thesisSummary[$locale], thesisSummary.en),
  supervisor,
  technologiesLearned,
  language
}`

export const featuredProjectsQuery = `*[_type == "project" && featured == true]
| order(order asc, year desc){
  "title": coalesce(title[$locale], title.en),
  "slug": slug.current,
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  technologies,
  status,
  "coverImage": coverImage.asset->url,
  category,
  year
}`

export const projectsListQuery = `*[_type == "project"]
| order(order asc, year desc){
  "title": coalesce(title[$locale], title.en),
  "slug": slug.current,
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  technologies,
  status,
  "coverImage": coverImage.asset->url,
  category,
  year
}`

export const projectBySlugQuery = `*[_type == "project" && slug.current == $slug][0]{
  "title": coalesce(title[$locale], title.en),
  "slug": slug.current,
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  "overview": coalesce(overview[$locale], overview.en),
  "problemStatement": coalesce(problemStatement[$locale], problemStatement.en),
  technologies,
  skills,
  "role": coalesce(role[$locale], role.en),
  "duration": coalesce(duration[$locale], duration.en),
  teamSize,
  status,
  category,
  year,
  "caseStudy": coalesce(caseStudy[$locale], caseStudy.en),
  "coverImage": coverImage.asset->url,
  "gallery": gallery[]{
    "url": asset->url
  },
  github,
  liveDemo,
  documentation,
  publication,
  "seoTitle": coalesce(seoTitle[$locale], seoTitle.en),
  "seoDescription": coalesce(seoDescription[$locale], seoDescription.en),
  "seoImage": seoImage.asset->url,
  "previous": *[_type == "project" && order < *[_type == "project" && slug.current == $slug][0].order]
    | order(order desc)[0]{
      "slug": slug.current,
      "title": coalesce(title[$locale], title.en)
    },
  "next": *[_type == "project" && order > *[_type == "project" && slug.current == $slug][0].order][0]{
    "slug": slug.current,
    "title": coalesce(title[$locale], title.en)
  }
}`

export const projectSlugsQuery = `*[_type == "project"] | order(order asc, year desc){ "slug": slug.current }`

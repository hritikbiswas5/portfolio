export const homeQuery = `*[_type == "home"][0]{
  heroHeading,
  heroSubheading,
  heroDescription,
  primaryCtaLabel,
  primaryCtaLink,
  building,
  learning,
  lookingFor,
  aboutTitle,
  aboutPreview,
  aboutButtonLabel,
  technicalSnapshot,
  featuredProjectsTitle,
  featuredProjectsDescription,
  contactHeading,
  contactDescription,
  contactButtonLabel,
  seoTitle,
  seoDescription,
  seoImage
}`

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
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
  copyright,
  "resume": resume.asset->url,
  "faviconUrl": favicon.asset->url,
  "ogImageUrl": defaultOgImage.asset->url,
}`

export const featuredProjectsQuery = `*[_type == "project" && featured == true]
| order(order asc, year desc){
  title,
  "slug": slug.current,
  shortDescription,
  technologies,
  status,
  "coverImage": coverImage.asset->url,
  category,
  year
}`

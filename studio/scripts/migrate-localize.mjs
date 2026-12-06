/**
 * Migration: add field-level bilingual support ({ en, de }) to portfolio content.
 *
 * Wraps the listed text fields of every document into localized objects:
 *   string / text       -> { en: <old value>, de: <German draft> }
 *   portableText        -> { en: <old blocks> }               (no de; PT not drafted)
 *   array of strings    -> [ { en: item, de: <German draft> }, ... ]
 *
 * Safety rules:
 *   - Only the fields in FIELDS below are touched. Images, slugs, references,
 *     files, dates, URLs, enums, numbers and skill/technology arrays are never
 *     read or written here.
 *   - Uses patch(...).set({...}) per document. Never createOrReplace,
 *     createOrReplaceDoc or delete.
 *   - Idempotent: a field that already holds an object with an "en" key (or an
 *     array of such objects) is skipped.
 *   - German drafts live in the TRANSLATIONS map, keyed by documentId/field,
 *     each paired with the English source it was written against. At run time
 *     the current English value is fetched through the client; if it no longer
 *     matches the recorded source, the German draft is dropped and only { en }
 *     is written (the value changed since the draft was written).
 *
 * Config: projectId / dataset / apiVersion are read from the studio config
 * (studio/env.js, which in turn reads the NEXT_PUBLIC_SANITY_* variables from
 * .env.local). The write token is read from the SANITY_WRITE_TOKEN env var and
 * is never hardcoded or printed.
 *
 * Usage:
 *   node studio/scripts/migrate-localize.mjs --dry-run   (default)
 *   SANITY_WRITE_TOKEN=*** node studio/scripts/migrate-localize.mjs --apply
 *
 * --dry-run performs only reads (works tokenless) and prints the patches.
 * --apply requires SANITY_WRITE_TOKEN and writes the patches.
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createClient } from '@sanity/client'

/* ------------------------------------------------------------------ */
/* Flags                                                              */
/* ------------------------------------------------------------------ */

const args = process.argv.slice(2)
const apply = args.includes('--apply')
if (apply && args.includes('--dry-run')) {
  console.error('Pass either --dry-run or --apply, not both.')
  process.exit(1)
}
const dryRun = !apply

// Status reporter for this CLI. `--quiet` suppresses it; fatal errors still go
// to the error stream via console.error below. Writes to stdout directly so the
// script carries no console calls for reporting (AGENTS.md).
const quiet = args.includes('--quiet')
const log = (...parts) => {
  if (!quiet) process.stdout.write(parts.map(String).join(' ') + '\n')
}

/* ------------------------------------------------------------------ */
/* Env: load .env.local (without overriding the real environment) so the
 * studio config's NEXT_PUBLIC_SANITY_* variables are available, then read
 * them from the studio config itself.                                */
/* ------------------------------------------------------------------ */

function loadLocalEnv() {
  const here = dirname(fileURLToPath(import.meta.url))
  const envPath = resolve(here, '..', '..', '.env.local')
  let raw
  try {
    raw = readFileSync(envPath, 'utf8')
  } catch {
    return
  }
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] === undefined) process.env[key] = value
  }
}

/* ------------------------------------------------------------------ */
/* Field map: which fields of each document type get localized, and
 * with which wrapper kind.                                            */
/* ------------------------------------------------------------------ */

const FIELDS = {
  siteSettings: {
    professionalTitle: 'string',
    tagline: 'string',
    status: 'string',
    availability: 'string',
    lookingFor: 'string',
    areasOfInterest: 'stringArray',
    siteDescription: 'text',
    footerText: 'string',
  },
  home: {
    heroHeading: 'string',
    heroSubheading: 'string',
    heroDescription: 'text',
    primaryCtaLabel: 'string',
    building: 'string',
    learning: 'string',
    lookingFor: 'string',
    aboutTitle: 'string',
    aboutPreview: 'text',
    aboutButtonLabel: 'string',
    featuredProjectsTitle: 'string',
    featuredProjectsDescription: 'text',
    contactHeading: 'string',
    contactDescription: 'text',
    contactButtonLabel: 'string',
    seoTitle: 'string',
    seoDescription: 'text',
  },
  project: {
    title: 'string',
    shortDescription: 'text',
    overview: 'text',
    problemStatement: 'text',
    role: 'string',
    duration: 'string',
    caseStudy: 'portableText',
    seoTitle: 'string',
    seoDescription: 'text',
  },
  experience: {
    position: 'string',
    summary: 'text',
    narrative: 'portableText',
    achievements: 'portableText',
  },
  education: {
    degree: 'string',
    program: 'string',
    overview: 'portableText',
    academicFocus: 'stringArray',
    thesisTitle: 'string',
    thesisSummary: 'text',
  },
}

/* ------------------------------------------------------------------ */
/* German first-draft translations, keyed by documentId -> field.
 *
 * Each entry records `en` (the exact English value this draft was written
 * against) and `de` (the German draft). Edit `de` freely before applying.
 * If the live `en` value no longer matches, the script writes { en } only
 * and reports the field as "en-only (value changed)".
 *
 * Technical terms (Automation, Robotics, IoT, ROS 2, FastAPI, ...) are kept
 * in English, per the translation brief.
 * ------------------------------------------------------------------ */

const TRANSLATIONS = {
  siteSettings: {
    professionalTitle: {
      en: "Master's Student in Automation & Robotics",
      de: 'Masterstudierender für Automation & Robotics',
    },
    tagline: {
      en: 'Building at the intersection of robotics, software, and systems.',
      de: 'Ich entwickle an der Schnittstelle von Robotics, Software und Systemen.',
    },
    status: {
      en: 'Available for Werkstudent positions and internships',
      de: 'Verfügbar für Werkstudentenstellen und Praktika',
    },
    availability: {
      en: 'Available from January 2027',
      de: 'Verfügbar ab Januar 2027',
    },
    lookingFor: {
      en: 'Robotics, Automation, Embedded Systems, Industrial Software',
      de: 'Robotics, Automation, Embedded Systems, industrielle Software',
    },
    areasOfInterest: {
      en: ['Robotics', 'Digital Twins', 'Industrial Automation', 'Distributed Systems', 'Embedded Systems'],
      de: ['Robotics', 'Digitale Zwillinge', 'Industrie-Automation', 'Verteilte Systeme', 'Embedded Systems'],
    },
    siteDescription: {
      en: "Automation & Robotics Master's student at TU Dortmund building digital twins, ROS 2 simulations and FastAPI backends. Open to Werkstudent roles and internships.",
      de: 'Masterstudierender für Automation & Robotics an der TU Dortmund. Ich entwickle digitale Zwillinge, ROS 2-Simulationen und FastAPI-Backends. Offen für Werkstudentenstellen und Praktika.',
    },
    footerText: {
      en: 'Built with Next.js and Sanity.',
      de: 'Erstellt mit Next.js und Sanity.',
    },
  },

  home: {
    heroHeading: { en: 'Hritik Biswas', de: 'Hritik Biswas' },
    heroSubheading: {
      en: 'Automation & Robotics Engineer',
      de: 'Ingenieur für Automation & Robotics',
    },
    heroDescription: {
      en: 'I build distributed digital twins, containerized backends and robotic simulations with Python, FastAPI, Docker and ROS 2.',
      de: 'Ich entwickle verteilte digitale Zwillinge, containerisierte Backends und robotische Simulationen mit Python, FastAPI, Docker und ROS 2.',
    },
    primaryCtaLabel: { en: 'View projects', de: 'Projekte ansehen' },
    building: {
      en: 'A distributed digital twin platform for electrical grid simulation',
      de: 'Eine Plattform für verteilte digitale Zwillinge zur Simulation elektrischer Netze',
    },
    learning: {
      en: 'ROS2, Docker, and distributed systems architecture',
      de: 'ROS2, Docker und verteilte Systemarchitektur',
    },
    lookingFor: {
      en: 'Werkstudent or internship in robotics, automation, or embedded systems',
      de: 'Werkstudentenstelle oder Praktikum in Robotics, Automation oder Embedded Systems',
    },
    aboutTitle: { en: 'About', de: 'Über mich' },
    aboutPreview: {
      en: 'Automation and Robotics student at TU Dortmund with a background in electrical engineering and industrial software. I build systems that are precise, maintainable, and grounded in real engineering problems.',
      de: 'Student für Automation und Robotics an der TU Dortmund mit Hintergrund in Elektrotechnik und industrieller Software. Ich entwickle Systeme, die präzise, wartbar und auf echten Ingenieursaufgaben aufgebaut sind.',
    },
    aboutButtonLabel: { en: 'More about me', de: 'Mehr über mich' },
    featuredProjectsTitle: { en: 'Selected work', de: 'Ausgewählte Projekte' },
    featuredProjectsDescription: {
      en: 'Engineering projects, from distributed simulation platforms to embedded IoT systems.',
      de: 'Ingenieursprojekte – von verteilten Simulationsplattformen bis zu eingebetteten IoT-Systemen.',
    },
    contactHeading: { en: "Let's work together", de: 'Lass uns zusammenarbeiten' },
    contactDescription: {
      en: "I'm looking for Werkstudent positions and internships in automation, robotics and software engineering. Based in Dortmund.",
      de: 'Ich suche Werkstudentenstellen und Praktika in Automation, Robotics und Softwareentwicklung. Standort: Dortmund.',
    },
    contactButtonLabel: { en: 'Get in touch', de: 'Kontakt aufnehmen' },
    seoTitle: { en: 'Hritik Biswas - Automation & Robotics', de: 'Hritik Biswas - Automation & Robotics' },
    seoDescription: {
      en: "Hritik Biswas is an Automation & Robotics Master's student at TU Dortmund building digital twins and ROS 2 simulations. Open to Werkstudent roles.",
      de: 'Hritik Biswas ist Masterstudierender für Automation & Robotics an der TU Dortmund und entwickelt digitale Zwillinge sowie ROS 2-Simulationen. Offen für Werkstudentenstellen.',
    },
  },

  'project-simaas': {
    // Note: the source title uses an en dash (–, U+2013), not a hyphen.
    title: {
      en: 'SIMAAS \u2013 Distributed Digital Twin Platform for Electrical Grids',
      de: 'SIMAAS \u2013 Plattform für verteilte digitale Zwillinge elektrischer Netze',
    },
    shortDescription: {
      en: 'Contributed to a digital twin platform for electrical grids that runs simulations asynchronously on a shared S3 data layer.',
      de: 'Mitwirkung an einer Plattform für digitale Zwillinge elektrischer Netze, die Simulationen asynchron auf einer gemeinsamen S3-Datenebene ausführt.',
    },
    overview: {
      en: 'SIMAAS is a distributed digital twin platform for electrical grids, developed at TU Dortmund with IEEE. Users configure and run grid simulations on the SIMONA engine through a web interface, while containerized services execute them asynchronously.',
      de: 'SIMAAS ist eine Plattform für verteilte digitale Zwillinge elektrischer Netze, entwickelt an der TU Dortmund gemeinsam mit IEEE. Über eine Web-Oberfläche konfigurieren Nutzer Netzsimulationen auf der SIMONA-Engine; containerisierte Dienste führen sie asynchron aus.',
    },
    problemStatement: {
      en: 'Existing grid simulation tools lack scalability and real-time collaboration. SIMAAS addresses this by distributing simulation workloads across containerized services with a message queue backbone.',
      de: 'Bestehende Netzsimulationstools mangelt an Skalierbarkeit und Echtzeit-Kollaboration. SIMAAS löst dies, indem es Simulationslasten über containerisierte Dienste mit einem Message-Queue-Backbone verteilt.',
    },
    role: { en: 'Full-stack and DevOps developer', de: 'Full-Stack- und DevOps-Entwickler' },
    duration: { en: '6 months', de: '6 Monate' },
  },

  'project-iot-industrial-monitoring': {
    title: {
      en: 'IoT-Based Industrial Parameters Monitoring System',
      de: 'IoT-basiertes Monitoring-System für industrielle Prozessparameter',
    },
    shortDescription: {
      en: 'An embedded IoT system for real-time acquisition and monitoring of critical industrial environmental data.',
      de: 'Ein eingebettetes IoT-System zur Echtzeit-Erfassung und Überwachung wichtiger industrieller Umgebungsdaten.',
    },
    overview: {
      en: 'An embedded IoT system for real-time acquisition and monitoring of critical industrial environmental parameters including temperature, humidity, pressure, and gas concentration.',
      de: 'Ein eingebettetes IoT-System zur Echtzeit-Erfassung und Überwachung kritischer industrieller Umgebungsparameter wie Temperatur, Luftfeuchtigkeit, Druck und Gasconzentration.',
    },
    problemStatement: {
      en: 'Manual monitoring of industrial environment parameters is error-prone and slow. This system provides continuous automated data acquisition with cloud-based visualization.',
      de: 'Das manuelle Monitoring industrieller Umgebungsparameter ist fehleranfällig und langsam. Dieses System ermöglicht eine kontinuierliche, automatisierte Datenerfassung mit cloudbasierter Visualisierung.',
    },
    role: { en: 'Sole Developer', de: 'Alleiniger Entwickler' },
    duration: { en: '3 months', de: '3 Monate' },
  },

  'experience-samichinam': {
    position: { en: 'Customer Success Associate', de: 'Mitarbeiter im Customer Success' },
    summary: {
      en: 'Application configuration, data orchestration, and device interfacing within GxP-regulated pharmaceutical environments.',
      de: 'Anwendungskonfiguration, Datenorchestrierung und Geräteanbindung in GxP-regulierten pharmazeutischen Umgebungen.',
    },
  },

  'education-tu-dortmund': {
    // Degree names are kept as-is (they are formal, internationally used designations).
    degree: { en: 'Master of Science', de: 'Master of Science' },
    program: { en: 'Automation and Robotics', de: 'Automation und Robotics' },
    academicFocus: {
      en: ['Reinforcement Learning', 'Control Systems', 'Industrial Automation', 'Machine Learning for Robotics', 'Simulation'],
      de: ['Reinforcement Learning', 'Regelungstechnik', 'Industrie-Automation', 'Machine Learning für Robotics', 'Simulation'],
    },
  },

  'education-pune-university': {
    degree: { en: 'Bachelor of Engineering', de: 'Bachelor of Engineering' },
    program: { en: 'Electrical Engineering', de: 'Elektrotechnik' },
    academicFocus: {
      en: ['Electrical Machines', 'Power Systems', 'Control Theory', 'Embedded Systems'],
      de: ['Elektromaschinen', 'Energieversorgung', 'Regelungstheorie', 'Eingebettete Systeme'],
    },
  },
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

function isLocalized(kind, value) {
  if (kind === 'stringArray') {
    return (
      Array.isArray(value) &&
      value.length > 0 &&
      value.every((item) => item && typeof item === 'object' && 'en' in item)
    )
  }
  return typeof value === 'object' && value !== null && !Array.isArray(value) && 'en' in value
}

function arraysMatch(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false
  return a.every((v, i) => v === b[i])
}

// Decide how (or whether) a single field value becomes localized.
// Returns { wrapped, newValue, enOnly } or { wrapped:false, reason }.
function wrapField(kind, value, translation) {
  if (value === undefined || value === null) return { wrapped: false, reason: 'absent' }
  if (isLocalized(kind, value)) return { wrapped: false, reason: 'already-localized' }

  if (kind === 'portableText') {
    // Portable Text is wrapped as { en } only; no German draft is produced.
    return { wrapped: true, newValue: { en: value }, enOnly: true }
  }

  if (kind === 'stringArray') {
    if (!Array.isArray(value) || value.length === 0) return { wrapped: false, reason: 'absent' }
    const deArr =
      translation && arraysMatch(translation.en, value) ? translation.de : null
    const newValue = value.map((item, i) => (deArr ? { en: item, de: deArr[i] } : { en: item }))
    return { wrapped: true, newValue, enOnly: !deArr }
  }

  // string / text
  const de = translation && translation.en === value ? translation.de : undefined
  return { wrapped: true, newValue: de !== undefined ? { en: value, de } : { en: value }, enOnly: de === undefined }
}

function shorten(text, max = 72) {
  const s = String(text)
  return s.length > max ? s.slice(0, max - 1) + '…' : s
}

function describe(value, kind) {
  if (value === undefined || value === null) return '(none)'
  if (kind === 'portableText') return `<portable text, ${Array.isArray(value) ? value.length : 0} blocks>`
  if (Array.isArray(value)) return '[' + value.map((v) => shorten(String(v), 24)).join(', ') + ']'
  return shorten(JSON.stringify(value))
}

/* ------------------------------------------------------------------ */
/* Main                                                               */
/* ------------------------------------------------------------------ */

loadLocalEnv()

const { projectId, dataset, apiVersion } = await import('../env.js')

if (!projectId || !dataset) {
  console.error(
    'Missing Sanity projectId/dataset. Run via the npm script (which loads .env.local) or set NEXT_PUBLIC_SANITY_PROJECT_ID / NEXT_PUBLIC_SANITY_DATASET.',
  )
  process.exit(1)
}

const writeToken = process.env.SANITY_WRITE_TOKEN

if (apply && !writeToken) {
  console.error(
    'SANITY_WRITE_TOKEN is not set. Refusing to run --apply without a write token. ' +
      'Set SANITY_WRITE_TOKEN and re-run, or use --dry-run to inspect the changes first.',
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token: apply ? writeToken : undefined,
  useCdn: false,
})

log(`Sanity: project=${projectId} dataset=${dataset} apiVersion=${apiVersion}`)
log(`Mode: ${dryRun ? 'DRY RUN (read-only, nothing is written)' : 'APPLY (writing patches)'}`)
log('')

const totals = { docs: 0, docsPatched: 0, fieldsWrapped: 0, fieldsSkipped: 0, fieldsEnOnly: 0 }
const skippedReport = []
const enOnlyReport = []

for (const type of Object.keys(FIELDS)) {
  const fieldMap = FIELDS[type]
  const docs = await client.fetch(`*[_type == $type]`, { type })

  for (const doc of docs) {
    totals.docs += 1
    const translationFor = TRANSLATIONS[doc._id] || {}
    const patch = {}
    const docLines = []
    let wrappedHere = 0

    for (const [field, kind] of Object.entries(fieldMap)) {
      const current = doc[field]
      const result = wrapField(kind, current, translationFor[field])

      if (!result.wrapped) {
        totals.fieldsSkipped += 1
        skippedReport.push(`${doc._id}.${field} (${result.reason})`)
        docLines.push(`  skip   ${field.padEnd(28)} ${result.reason}`)
        continue
      }

      patch[field] = result.newValue
      totals.fieldsWrapped += 1
      wrappedHere += 1
      if (result.enOnly) {
        totals.fieldsEnOnly += 1
        enOnlyReport.push(`${doc._id}.${field}`)
      }
      docLines.push(`  wrap   ${field.padEnd(28)} ${describe(current, kind)}`)
    }

    if (wrappedHere > 0) {
      totals.docsPatched += 1
      log(`\n${doc._id}  (${type})  — ${wrappedHere} field(s)`)
      for (const line of docLines) log(line)

      if (!dryRun) {
        await client.patch(doc._id).set(patch).commit()
        log('  -> patched')
      }
    } else {
      log(`\n${doc._id}  (${type})  — nothing to do`)
      for (const line of docLines) log(line)
    }
  }
}

log('\n----------------------------------------')
log('Summary')
log(`  documents scanned : ${totals.docs}`)
log(`  documents patched : ${totals.docsPatched}`)
log(`  fields wrapped    : ${totals.fieldsWrapped}`)
log(`  fields skipped    : ${totals.fieldsSkipped}`)
log(`  fields en-only    : ${totals.fieldsEnOnly}`)
if (skippedReport.length) {
  log('\n  Skipped fields:')
  for (const s of skippedReport) log(`   - ${s}`)
}
if (enOnlyReport.length) {
  log('\n  En-only (no German draft applied):')
  for (const s of enOnlyReport) log(`   - ${s}`)
}

if (dryRun) {
  log('\nDry run complete. No changes were written.')
  log('Review the German drafts in TRANSLATIONS, then re-run with --apply (and SANITY_WRITE_TOKEN).')
} else {
  log('\nApply complete.')
}

import {defineType, defineField} from 'sanity'

// Portable Text block config shared by every rich-text field in this Studio.
// Localized Portable Text reuses the exact same block config for both locales
// so the German editor mirrors the English one.
const blocks = [{type: 'block'}]

// Field-level localization types (EN source + DE translation), see ADR-005.
// `de` is always optional (German is a first-draft translation).
// `en` is optional here on purpose: it mirrors the original field's
// requiredness. Previously-optional fields stay optional, and the only
// originally-required localized field (project.title) enforces `en` at the
// field level in project.js ("adapted to .en where needed").
export const localizedString = defineType({
  name: 'localizedString',
  title: 'Localized String',
  type: 'object',
  fields: [
    defineField({name: 'en', title: 'English', type: 'string'}),
    defineField({name: 'de', title: 'Deutsch', type: 'string'})
  ]
})

export const localizedText = defineType({
  name: 'localizedText',
  title: 'Localized Text',
  type: 'object',
  fields: [
    defineField({name: 'en', title: 'English', type: 'text'}),
    defineField({name: 'de', title: 'Deutsch', type: 'text'})
  ]
})

export const localizedPortableText = defineType({
  name: 'localizedPortableText',
  title: 'Localized Portable Text',
  type: 'object',
  fields: [
    defineField({name: 'en', title: 'English', type: 'array', of: blocks}),
    defineField({name: 'de', title: 'Deutsch', type: 'array', of: blocks})
  ]
})

// Array of localizedString, used for areas of interest and academic focus.
// Items inherit the optional `en` / optional `de` layout from localizedString.
export const localizedStringArray = defineType({
  name: 'localizedStringArray',
  title: 'Localized String Array',
  type: 'array',
  of: [{type: 'localizedString'}]
})

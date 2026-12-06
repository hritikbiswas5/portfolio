import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name:'fullName',type:'string',validation:Rule=>Rule.required()}),
    defineField({name:'preferredName',type:'string'}),
    defineField({name:'professionalTitle',type:'localizedString'}),
    defineField({name:'tagline',type:'localizedString'}),
    defineField({name:'status',type:'localizedString'}),
    defineField({name:'location',type:'string'}),
    defineField({name:'profilePhoto',type:'image'}),
    defineField({name:'email',type:'string'}),
    defineField({name:'github',type:'url'}),
    defineField({name:'linkedin',type:'url'}),
    defineField({name:'resume',type:'file'}),
    defineField({name:'availability',type:'localizedString'}),
    defineField({name:'employmentType',type:'string'}),
    defineField({name:'lookingFor',type:'localizedString'}),
    defineField({name:'areasOfInterest',type:'localizedStringArray'}),
    defineField({name:'siteTitle',type:'string'}),
    defineField({name:'siteDescription',type:'localizedText'}),
    defineField({name:'keywords',type:'array',of:[{type:'string'}]}),
    defineField({name:'defaultOgImage',type:'image'}),
    defineField({name:'footerText',type:'localizedString'}),
    defineField({name:'copyright',type:'string'}),
    defineField({name:'defaultLanguage',type:'string'}),
    defineField({name:'supportedLanguages',type:'array',of:[{type:'string'}]})
  ]
})

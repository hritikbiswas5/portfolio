import {defineType, defineField} from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name:'fullName',type:'string',validation:Rule=>Rule.required()}),
    defineField({name:'preferredName',type:'string'}),
    defineField({name:'professionalTitle',type:'string'}),
    defineField({name:'tagline',type:'string'}),
    defineField({name:'status',type:'string'}),
    defineField({name:'location',type:'string'}),
    defineField({name:'profilePhoto',type:'image'}),
    defineField({name:'email',type:'string'}),
    defineField({name:'github',type:'url'}),
    defineField({name:'linkedin',type:'url'}),
    defineField({name:'resume',type:'file'}),
    defineField({name:'availability',type:'string'}),
    defineField({name:'employmentType',type:'string'}),
    defineField({name:'lookingFor',type:'string'}),
    defineField({name:'areasOfInterest',type:'array',of:[{type:'string'}]}),
    defineField({name:'siteTitle',type:'string'}),
    defineField({name:'siteDescription',type:'text'}),
    defineField({name:'keywords',type:'array',of:[{type:'string'}]}),
    defineField({name:'defaultOgImage',type:'image'}),
    defineField({name:'favicon',type:'image'}),
    defineField({name:'footerText',type:'string'}),
    defineField({name:'copyright',type:'string'}),
    defineField({name:'defaultLanguage',type:'string'}),
    defineField({name:'supportedLanguages',type:'array',of:[{type:'string'}]})
  ]
})
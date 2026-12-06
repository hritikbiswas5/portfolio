import {defineType, defineField} from 'sanity'

export default defineType({
  name:'home',
  title:'Home',
  type:'document',
  fields:[
    defineField({name:'heroHeading',type:'localizedString'}),
    defineField({name:'heroSubheading',type:'localizedString'}),
    defineField({name:'heroDescription',type:'localizedText'}),
    defineField({name:'primaryCtaLabel',type:'localizedString'}),
    defineField({name:'primaryCtaLink',type:'string'}),
    defineField({name:'building',type:'localizedString'}),
    defineField({name:'learning',type:'localizedString'}),
    defineField({name:'lookingFor',type:'localizedString'}),
    defineField({name:'aboutTitle',type:'localizedString'}),
    defineField({name:'aboutPreview',type:'localizedText'}),
    defineField({name:'aboutButtonLabel',type:'localizedString'}),
    defineField({name:'technicalSnapshot',type:'array',of:[{type:'string'}]}),
    defineField({name:'featuredProjectsTitle',type:'localizedString'}),
    defineField({name:'featuredProjectsDescription',type:'localizedText'}),
    defineField({name:'contactHeading',type:'localizedString'}),
    defineField({name:'contactDescription',type:'localizedText'}),
    defineField({name:'contactButtonLabel',type:'localizedString'}),
    defineField({name:'seoTitle',type:'localizedString'}),
    defineField({name:'seoDescription',type:'localizedText'}),
    defineField({name:'seoImage',type:'image'})
  ]
})

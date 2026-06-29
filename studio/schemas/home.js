  import {defineType, defineField} from 'sanity'

export default defineType({
  name:'home',
  title:'Home',
  type:'document',
  fields:[
    defineField({name:'heroHeading',type:'string'}),
    defineField({name:'heroSubheading',type:'string'}),
    defineField({name:'heroDescription',type:'text'}),
    defineField({name:'primaryCtaLabel',type:'string'}),
    defineField({name:'primaryCtaLink',type:'string'}),
    defineField({name:'building',type:'string'}),
    defineField({name:'learning',type:'string'}),
    defineField({name:'lookingFor',type:'string'}),
    defineField({name:'aboutTitle',type:'string'}),
    defineField({name:'aboutPreview',type:'text'}),
    defineField({name:'aboutButtonLabel',type:'string'}),
    defineField({name:'technicalSnapshot',type:'array',of:[{type:'string'}]}),
    defineField({name:'featuredProjectsTitle',type:'string'}),
    defineField({name:'featuredProjectsDescription',type:'text'}),
    defineField({name:'contactHeading',type:'string'}),
    defineField({name:'contactDescription',type:'text'}),
    defineField({name:'contactButtonLabel',type:'string'}),
    defineField({name:'seoTitle',type:'string'}),
    defineField({name:'seoDescription',type:'text'}),
    defineField({name:'seoImage',type:'image'})
  ]
})
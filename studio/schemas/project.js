import {defineType, defineField} from 'sanity'

export default defineType({
  name:'project',
  title:'Project',
  type:'document',
  fields:[
    defineField({name:'title',type:'string',validation:Rule=>Rule.required()}),
    defineField({name:'slug',type:'slug',options:{source:'title'},validation:Rule=>Rule.required()}),
    defineField({name:'shortDescription',type:'text'}),
    defineField({name:'featured',type:'boolean'}),
    defineField({name:'order',type:'number'}),
    defineField({name:'status',type:'string'}),
    defineField({name:'overview',type:'text'}),
    defineField({name:'problemStatement',type:'text'}),
    defineField({name:'technologies',type:'array',of:[{type:'string'}]}),
    defineField({name:'role',type:'string'}),
    defineField({name:'teamSize',type:'number'}),
    defineField({name:'duration',type:'string'}),
    defineField({name:'caseStudy',type:'array',of:[{type:'block'}]}),
    defineField({name:'coverImage',type:'image'}),
    defineField({name:'gallery',type:'array',of:[{type:'image'}]}),
    defineField({name:'video',type:'url'}),
    defineField({name:'github',type:'url'}),
    defineField({name:'liveDemo',type:'url'}),
    defineField({name:'documentation',type:'url'}),
    defineField({name:'publication',type:'url'}),
    defineField({name:'category',type:'string'}),
    defineField({name:'year',type:'number'}),
    defineField({name:'skills',type:'array',of:[{type:'string'}]}),
    defineField({name:'seoTitle',type:'string'}),
    defineField({name:'seoDescription',type:'text'}),
    defineField({name:'seoImage',type:'image'})
  ]
})
import {defineType, defineField} from 'sanity'

export default defineType({
  name:'project',
  title:'Project',
  type:'document',
  preview:{select:{title:'title.en',subtitle:'status',media:'coverImage'}},
  fields:[
    defineField({name:'title',type:'localizedString',validation:Rule=>Rule.required().custom(value=>(value&&value.en)?true:'English is required')}),
    defineField({name:'slug',type:'slug',options:{source:'title.en'},validation:Rule=>Rule.required()}),
    defineField({name:'shortDescription',type:'localizedText'}),
    defineField({name:'featured',type:'boolean'}),
    defineField({name:'order',type:'number'}),
    defineField({name:'status',type:'string'}),
    defineField({name:'overview',type:'localizedText'}),
    defineField({name:'problemStatement',type:'localizedText'}),
    defineField({name:'technologies',type:'array',of:[{type:'string'}]}),
    defineField({name:'role',type:'localizedString'}),
    defineField({name:'teamSize',type:'number'}),
    defineField({name:'duration',type:'localizedString'}),
    defineField({name:'caseStudy',type:'localizedPortableText'}),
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
    defineField({name:'seoTitle',type:'localizedString'}),
    defineField({name:'seoDescription',type:'localizedText'}),
    defineField({name:'seoImage',type:'image'})
  ]
})

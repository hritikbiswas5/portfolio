import {defineType, defineField} from 'sanity'

export default defineType({
  name:'experience',
  title:'Experience',
  type:'document',
  preview:{select:{title:'position.en',subtitle:'company'}},
  fields:[
    defineField({name:'company',type:'string'}),
    defineField({name:'position',type:'localizedString'}),
    defineField({name:'employmentType',type:'string'}),
    defineField({name:'location',type:'string'}),
    defineField({name:'startDate',type:'date'}),
    defineField({name:'endDate',type:'date'}),
    defineField({name:'currentRole',type:'boolean'}),
    defineField({name:'summary',type:'localizedText'}),
    defineField({name:'narrative',type:'localizedPortableText'}),
    defineField({name:'technologies',type:'array',of:[{type:'string'}]}),
    defineField({name:'skillsDeveloped',type:'array',of:[{type:'string'}]}),
    defineField({name:'achievements',type:'localizedPortableText'})
  ]
})

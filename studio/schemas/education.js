import {defineType, defineField} from 'sanity'

export default defineType({
  name:'education',
  title:'Education',
  type:'document',
  fields:[
    defineField({name:'institution',type:'string'}),
    defineField({name:'degree',type:'string'}),
    defineField({name:'program',type:'string'}),
    defineField({name:'location',type:'string'}),
    defineField({name:'institutionWebsite',type:'url'}),
    defineField({name:'startDate',type:'date'}),
    defineField({name:'endDate',type:'date'}),
    defineField({name:'currentlyStudying',type:'boolean'}),
    defineField({name:'overview',type:'array',of:[{type:'block'}]}),
    defineField({name:'academicFocus',type:'array',of:[{type:'string'}]}),
    defineField({name:'keyProjects',type:'array',of:[{type:'reference',to:[{type:'project'}]}]}),
    defineField({name:'thesisTitle',type:'string'}),
    defineField({name:'thesisSummary',type:'text'}),
    defineField({name:'supervisor',type:'string'}),
    defineField({name:'technologiesLearned',type:'array',of:[{type:'string'}]}),
    defineField({name:'language',type:'string'})
  ]
})
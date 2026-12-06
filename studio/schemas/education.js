import {defineType, defineField} from 'sanity'

export default defineType({
  name:'education',
  title:'Education',
  type:'document',
  preview:{select:{title:'degree.en',subtitle:'institution'}},
  fields:[
    defineField({name:'institution',type:'string'}),
    defineField({name:'degree',type:'localizedString'}),
    defineField({name:'program',type:'localizedString'}),
    defineField({name:'location',type:'string'}),
    defineField({name:'institutionWebsite',type:'url'}),
    defineField({name:'startDate',type:'date'}),
    defineField({name:'endDate',type:'date'}),
    defineField({name:'currentlyStudying',type:'boolean'}),
    defineField({name:'overview',type:'localizedPortableText'}),
    defineField({name:'academicFocus',type:'localizedStringArray'}),
    defineField({name:'keyProjects',type:'array',of:[{type:'reference',to:[{type:'project'}]}]}),
    defineField({name:'thesisTitle',type:'localizedString'}),
    defineField({name:'thesisSummary',type:'localizedText'}),
    defineField({name:'supervisor',type:'string'}),
    defineField({name:'technologiesLearned',type:'array',of:[{type:'string'}]}),
    defineField({name:'language',type:'string'})
  ]
})

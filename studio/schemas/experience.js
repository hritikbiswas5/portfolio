import {defineType, defineField} from 'sanity'

export default defineType({
  name:'experience',
  title:'Experience',
  type:'document',
  fields:[
    defineField({name:'company',type:'string'}),
    defineField({name:'position',type:'string'}),
    defineField({name:'employmentType',type:'string'}),
    defineField({name:'location',type:'string'}),
    defineField({name:'startDate',type:'date'}),
    defineField({name:'endDate',type:'date'}),
    defineField({name:'currentRole',type:'boolean'}),
    defineField({name:'summary',type:'text'}),
    defineField({name:'narrative',type:'array',of:[{type:'block'}]}),
    defineField({name:'technologies',type:'array',of:[{type:'string'}]}),
    defineField({name:'skillsDeveloped',type:'array',of:[{type:'string'}]}),
    defineField({name:'achievements',type:'array',of:[{type:'block'}]})
  ]
})
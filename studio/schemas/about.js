import {defineType, defineField} from 'sanity'

export default defineType({
  name:'about',
  title:'About',
  type:'document',
  preview:{select:{title:'pageTitle.en',subtitle:'bio.en'}},
  fields:[
    defineField({name:'pageTitle',type:'localizedString'}),
    defineField({name:'bio',type:'localizedPortableText'}),
    defineField({name:'seoTitle',type:'localizedString'}),
    defineField({name:'seoDescription',type:'localizedText'})
  ]
})

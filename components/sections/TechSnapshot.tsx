import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import TechnologyTag from "@/components/ui/TechnologyTag"

type Props={
 tags:string[]
 label:string
 title:string
}

export default function TechSnapshot({tags,label,title}:Props){
 return(
  <Section>
   <SectionHeader label={label} title={title} />
   <div className="flex flex-wrap gap-3 mt-8">
    {tags.map(tag=>(<TechnologyTag key={tag} label={tag}/>))}
   </div>
  </Section>
 )
}

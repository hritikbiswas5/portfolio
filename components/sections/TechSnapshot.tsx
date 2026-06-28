import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import TechnologyTag from "@/components/ui/TechnologyTag"

type Props={tags:string[]}

export default function TechSnapshot({tags}:Props){
 return(
  <Section>
   <SectionHeader label="TECH" title="Technology Snapshot" />
   <div className="flex flex-wrap gap-3 mt-8">
    {tags.map(tag=>(<TechnologyTag key={tag} label={tag}/>))}
   </div>
  </Section>
 )
}
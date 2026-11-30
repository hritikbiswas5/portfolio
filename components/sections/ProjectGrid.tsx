import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"
import ProjectCard from "@/components/ui/ProjectCard"
import MotionReveal from "@/components/shared/MotionReveal"

type Project={
  title:string
  description:string
  image?:string
  tags:string[]
  status:string
  href:string
  year?:number
  category?:string
}

type Props={
  projects:Project[]
  label:string
  title:string
  linkLabel:string
  statusLabel:string
  yearLabel:string
  categoryLabel:string
}

export default function ProjectGrid({projects,label,title,linkLabel,statusLabel,yearLabel,categoryLabel}:Props){
  const columns = projects.length >= 3 ? 3 : 2
  return(
    <Section>
    <MotionReveal>
    <SectionHeader label={label} title={title} />
    <Grid columns={columns} className="mt-8">
     {projects.map(p=>(
       <ProjectCard key={p.href} {...p} linkLabel={linkLabel} statusLabel={statusLabel} yearLabel={yearLabel} categoryLabel={categoryLabel}/>
     ))}
    </Grid>
    </MotionReveal>
   </Section>
  )
}

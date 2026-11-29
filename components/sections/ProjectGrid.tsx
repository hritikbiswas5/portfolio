import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"
import ProjectCard from "@/components/ui/ProjectCard"
import MotionReveal from "@/components/shared/MotionReveal"

type Project={
 title:string
 description:string
 image:string
 tags:string[]
 status:string
 href:string
}

type Props={
 projects:Project[]
 label:string
 title:string
 linkLabel:string
 statusLabel:string
}

export default function ProjectGrid({projects,label,title,linkLabel,statusLabel}:Props){
 return(
   <Section>
   <MotionReveal>
   <SectionHeader label={label} title={title} />
   <Grid columns={3} className="mt-8">
    {projects.map(p=>(
      <ProjectCard key={p.href} {...p} linkLabel={linkLabel} statusLabel={statusLabel}/>
    ))}
   </Grid>
   </MotionReveal>
  </Section>
 )
}

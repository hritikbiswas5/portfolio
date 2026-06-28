import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"
import ProjectCard from "@/components/ui/ProjectCard"

type Project={
 title:string
 description:string
 image:string
 tags:string[]
 status:string
 href:string
}

type Props={projects:Project[]}

export default function ProjectGrid({projects}:Props){
 return(
  <Section>
   <SectionHeader label="PROJECTS" title="Selected Work" />
   <Grid columns={3} className="gap-8 mt-8">
    {projects.map(p=>(
     <ProjectCard key={p.href} {...p}/>
    ))}
   </Grid>
  </Section>
 )
}
import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"

type Props={
 data:{
  building?:string
  learning?:string
  lookingFor?:string
 }
 label?:string
 title?:string
}

export default function FocusGrid({data,label="FOCUS",title="Current Focus"}:Props){
 const sections=[
  {title:'BUILDING',content:data?.building},
  {title:'LEARNING',content:data?.learning},
  {title:'LOOKING FOR',content:data?.lookingFor}
 ]

 return(
  <Section>
   <SectionHeader label={label} title={title} />
   <Grid columns={3} className="gap-8 mt-8">
    {sections.map(col=>(
     <div key={col.title} className="border border-brand-border p-4">
      <h3 className="text-xs mb-4">[ {col.title} ]</h3>
      <p className="text-sm">{col.content}</p>
     </div>
    ))}
   </Grid>
  </Section>
 )
}

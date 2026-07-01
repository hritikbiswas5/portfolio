import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"

type Props={
 data:{
  building?:string
  learning?:string
  lookingFor?:string
 }
 label:string
 title:string
 fallback:string
 cardLabels:{
  building:string
  learning:string
  lookingFor:string
 }
}

export default function FocusGrid({data,label,title,fallback,cardLabels}:Props){
 const sections=[
  {title:cardLabels.building,content:data?.building},
  {title:cardLabels.learning,content:data?.learning},
  {title:cardLabels.lookingFor,content:data?.lookingFor}
 ].filter(col=>col.content)

 return(
  <Section>
   <SectionHeader label={label} title={title} />
   {sections.length > 0 ? (
    <Grid columns={3} className="gap-8 mt-8">
      {sections.map(col=>(
       <div key={col.title} className="bg-brand-surface border border-brand-border rounded-[2px] card-treatment p-4">
        <h3 className="text-xs mb-4">[ {col.title} ]</h3>
        <p className="text-sm text-brand-muted-readable leading-relaxed">{col.content}</p>
       </div>
      ))}
    </Grid>
   ) : (
    <p className="text-sm text-brand-muted mt-8">{fallback}</p>
   )}
  </Section>
 )
}

import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"

type Item={title:string,items:string[]}

type Props={items:Item[]}

export default function FocusGrid({items}:Props){
 return(
  <Section>
   <SectionHeader label="FOCUS" title="Current Focus" />
   <Grid columns={3} className="gap-8 mt-8">
    {items.map(col=>(
     <div key={col.title} className="border border-border p-4">
      <h3 className="text-xs mb-4">[ {col.title.toUpperCase()} ]</h3>
      <ul className="text-sm grid gap-2">
       {col.items.map(i=>(<li key={i}>{i}</li>))}
      </ul>
     </div>
    ))}
   </Grid>
  </Section>
 )
}
import Section from "@/components/layout/Section"
import Grid from "@/components/layout/Grid"
import MetadataStrip from "@/components/ui/MetadataStrip"
import { Button } from "@/components/ui/Button"
import Link from 'next/link'

type Props={
 title:string
 subtitle:string
 description:string
 cta:{label:string,href:string}
 metadata:string[]
}

export default function HeroSection({title,subtitle,description,cta,metadata}:Props){
 return(
  <Section>
   <div className="grid grid-cols-2 gap-12 items-start">
    <h1 className="text-[clamp(2rem,6vw,8rem)] font-black leading-[0.9] tracking-[-0.04em] min-w-0 break-words">
     {title}
    </h1>
    <div className="grid gap-6 max-w-md">
     <h2 className="text-lg">{subtitle}</h2>
     <p className="text-sm">{description}</p>
     <Link href={cta.href}>
        <Button>{cta.label}</Button>
    </Link>
    </div>
   </div>
   <div className="mt-12">
    <MetadataStrip items={metadata}/>
   </div>
  </Section>
 )
}
import Section from "@/components/layout/Section"
import MetadataStrip from "@/components/ui/MetadataStrip"
import { buttonVariants } from "@/components/ui/Button"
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
     <h1 className="text-[clamp(4rem,9vw,12rem)] font-black leading-[0.9] tracking-[-0.04em] min-w-0 break-words">
      {title}
     </h1>
     <div className="grid gap-6 max-w-md">
      <p className="text-lg font-heading uppercase tracking-[-0.03em]">{subtitle}</p>
      <p className="text-sm">{description}</p>
      <Link href={cta.href} className={buttonVariants()}>
       {cta.label}
      </Link>
     </div>
    </div>
   <div className="mt-12">
    <MetadataStrip items={metadata}/>
   </div>
  </Section>
 )
}
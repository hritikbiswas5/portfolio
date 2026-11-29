import Section from "@/components/layout/Section"
import { buttonVariants } from "@/components/ui/Button"
import { Link } from '@/i18n/navigation'

type Props={
 title:string
 subtitle:string
 description:string
 cta:{label:string,href:string}
 metadata:string[]
}

export default function HeroSection({title,subtitle,description,cta,metadata}:Props){
 const subtitleText=subtitle ?? ''
 const metadataText=metadata?.join(' · ') ?? ''

 return(
  <Section bordered={false} className="min-h-screen flex items-center">
   <div className="grid grid-cols-1 md:grid-cols-[1fr_460px] gap-x-12 md:gap-x-16 gap-y-12 md:items-center w-full min-w-0">
    <h1 className="text-[clamp(4rem,9vw,12rem)] font-bold leading-[0.9] tracking-[-0.04em] min-w-0 wrap-break-word">
     {title}
    </h1>
    <div className="grid h-fit w-full border border-brand-border bg-brand-surface card-treatment">
     <div className="p-8">
        <p className="text-xl font-heading uppercase tracking-[-0.03em]">
        {subtitleText}
        </p>

     </div>
     <div className="px-8 pb-6">
      <p className="text-base leading-7 text-brand-muted-readable">{description}</p>
     </div>
     <div className="px-8 pt-0 pb-8">
      <Link href={cta.href} className={buttonVariants()}>
       {cta.label}
      </Link>
     </div>
    </div>
   </div>
     <div className="mt-20 md:mt-32">
      <div className="w-full border-t border-b border-brand-border py-3 px-4">
        <p data-hero-metadata="true" className="font-mono text-sm md:text-base uppercase tracking-widest text-brand-muted-readable">
         {metadataText}
          <span aria-hidden="true" className="terminal-cursor inline-block h-[1em] w-[0.2em] align-text-bottom bg-brand-terminal ml-[0.25em]" />
        </p>
      </div>
    </div>
  </Section>
 )
}

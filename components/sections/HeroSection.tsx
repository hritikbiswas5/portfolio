import { buttonVariants } from "@/components/ui/Button"
import { Link } from '@/i18n/navigation'
import AmbientLight from "@/components/effects/AmbientLight"
import HeadingDecode from "@/components/effects/HeadingDecode"
import RobotArm from "@/components/effects/RobotArm"
import TelemetryStrip from "@/components/effects/TelemetryStrip"

type Props={
 title:string
 subtitle:string
 description:string
 cta:{label:string,href:string}
 contactCta?:{label:string,href:string}
 metadata:string[]
}

export default function HeroSection({title,subtitle,description,cta,contactCta,metadata}:Props){
 const subtitleText=subtitle ?? ''
 return(
  <section data-hero className="relative -mt-16 flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden pt-20 pb-8 lg:pt-32">
   <AmbientLight />
   <div className="relative mx-auto flex w-full max-w-360 min-w-0 flex-1 flex-col px-6">
    <div className="grid w-full min-w-0 grid-cols-1 items-start gap-y-12 pb-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-16">
    <div className="flex max-w-xl flex-col">
      <h1 className="text-[clamp(4rem,9vw,12rem)] font-bold leading-[0.9] tracking-[-0.04em] min-w-0 wrap-break-word">
       {title ? (
         <HeadingDecode text={title} />
        ) : null}
      </h1>
      <div className="mt-8 max-w-[480px] border-l border-brand-border pl-4 sm:pl-5">
       <p className="font-mono text-sm uppercase tracking-widest text-brand-muted-readable">
        {subtitleText}
       </p>
       <p className="mt-4 text-base leading-7 text-brand-muted-readable">{description}</p>
       <div className="mt-8 flex flex-wrap gap-3">
        <Link href={cta.href} className={buttonVariants()}>
         {cta.label}
        </Link>
        {contactCta ? (
          <a href={contactCta.href} className={buttonVariants({ variant: "secondary" })}>
           {contactCta.label}
          </a>
        ) : null}
       </div>
      </div>
     </div>
     <div className="h-[280px] min-w-0 sm:h-[320px] lg:h-full">
      <RobotArm />
     </div>
    </div>
    <div className="relative mt-auto min-w-0 w-full">
     <TelemetryStrip metadata={metadata} />
    </div>
   </div>
  </section>
 )
}

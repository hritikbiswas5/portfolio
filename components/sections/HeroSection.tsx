import Section from "@/components/layout/Section"
import { buttonVariants } from "@/components/ui/Button"
import { Link } from '@/i18n/navigation'
import AmbientLight from "@/components/effects/AmbientLight"
import RobotArm from "@/components/effects/RobotArm"
import TelemetryStrip from "@/components/effects/TelemetryStrip"

type Props={
 title:string
 subtitle:string
 description:string
 cta:{label:string,href:string}
 metadata:string[]
}

export default function HeroSection({title,subtitle,description,cta,metadata}:Props){
 const subtitleText=subtitle ?? ''
 return(
  <Section bordered={false} dataHero className="relative min-h-screen flex items-center overflow-hidden">
   <AmbientLight />
   <div className="relative grid grid-cols-1 md:grid-cols-[1fr_460px] gap-x-12 md:gap-x-16 gap-y-12 md:items-center w-full min-w-0">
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
    <div className="w-full md:col-start-2">
     <RobotArm />
    </div>
   </div>
      <div className="relative mt-20 md:mt-32">
       <TelemetryStrip metadata={metadata} />
     </div>
  </Section>
 )
}

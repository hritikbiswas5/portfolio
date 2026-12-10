'use client'

import { useSyncExternalStore } from 'react'
import { useReducedMotion } from "framer-motion"
import { useTranslations } from 'next-intl'
import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import TechnologyTag from "@/components/ui/TechnologyTag"
import CornerBracketFrame from "@/components/ui/CornerBracketFrame"
import MotionReveal from "@/components/shared/MotionReveal"

type Props={
 tags:string[]
 label:string
 title:string
}

export default function TechSnapshot({tags,label,title}:Props){
 const reduce=useReducedMotion()
 const mounted=useSyncExternalStore(()=>()=>{},()=>true,()=>false)
 const t=useTranslations('homepage')
 const marqueeTags=[...tags, ...tags, ...tags, ...tags, ...tags, ...tags]
 const showMarquee=mounted && !reduce && tags.length>0

 return(
  <Section>
   <ul className="sr-only">
    {tags.map(tag=>(
     <li key={tag}>{tag}</li>
    ))}
   </ul>
   <MotionReveal>
   <SectionHeader label={label} title={title} />
   {showMarquee ? (
     <div
      className="mt-8 marquee-mask overflow-x-hidden overflow-y-visible px-3 py-2"
      tabIndex={0}
      role="group"
      aria-label={t('tech.ariaLabel')}
     >
      <div className="tech-marquee flex w-max gap-3" aria-hidden="true">
       {marqueeTags.map((tag,index)=>(
        <CornerBracketFrame key={`${tag}-${index}`}>
         <TechnologyTag label={tag} className="px-6 py-3 text-base"/>
        </CornerBracketFrame>
       ))}
      </div>
     </div>
   ) : (
     <div className="flex flex-wrap gap-3 mt-8">
      {tags.map(tag=>(
        <CornerBracketFrame key={tag}>
          <TechnologyTag label={tag}/>
        </CornerBracketFrame>
      ))}
     </div>
   )}
   </MotionReveal>
  </Section>
 )
}

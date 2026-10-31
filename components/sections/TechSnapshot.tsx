'use client'

import { useReducedMotion } from "framer-motion"
import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import TechnologyTag from "@/components/ui/TechnologyTag"
import CornerBracketFrame from "@/components/ui/CornerBracketFrame"

type Props={
 tags:string[]
 label:string
 title:string
}

export default function TechSnapshot({tags,label,title}:Props){
 const reduce=useReducedMotion()
  const marqueeTags=[...tags, ...tags, ...tags, ...tags, ...tags, ...tags]
  // ensure reduced motion is only true when user prefers it
  const shouldAnimate = !reduce && tags && tags.length > 0


 return(
  <Section spacing="secondary">
   <SectionHeader label={label} title={title} />
    {reduce ? (
      <div className="flex flex-wrap gap-3 mt-8">
        {tags.map(tag=>(
          <CornerBracketFrame key={tag}>
            <TechnologyTag label={tag}/>
          </CornerBracketFrame>
        ))}
      </div>
    ) : (
      <div className="mt-8 marquee-mask overflow-x-hidden overflow-y-visible py-2" tabIndex={0}>
        <div className={`tech-marquee flex w-max gap-3 will-change-transform ${shouldAnimate ? '' : 'paused'}`} aria-hidden={Boolean(reduce)}>
          {marqueeTags.map((tag,index)=>(
            <CornerBracketFrame key={`${tag}-${index}`}>
              <TechnologyTag label={tag}/>
            </CornerBracketFrame>
          ))}
        </div>
      </div>
    )}
  </Section>
 )
}

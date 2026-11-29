'use client'

import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"

import CornerBracketFrame from "@/components/ui/CornerBracketFrame"
import MotionReveal from "@/components/shared/MotionReveal"
import { useState, useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion, useReducedMotion } from 'framer-motion'
import { buttonVariants } from '@/components/ui/Button'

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
  const reduce = useReducedMotion()
  const sections = [
    {title:cardLabels.building,content:data?.building},
    {title:cardLabels.learning,content:data?.learning},
    {title:cardLabels.lookingFor,content:data?.lookingFor}
  ]

  function FocusCard({ title, content }: { title: string; content: string }) {
    const [expanded, setExpanded] = useState(false)
    const [hasOverflow, setHasOverflow] = useState(false)
    const contentRef = useRef<HTMLParagraphElement | null>(null)
    const containerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
      const el = contentRef.current
      if (!el) return
      // measure clamped height and full height
      const clampedHeight = el.clientHeight
      // temporarily remove clamp class to measure full height (line-clamp via utility)
      const hadClamp = el.classList.contains('line-clamp-3')
      if (hadClamp) el.classList.remove('line-clamp-3')
      const fullHeight = el.scrollHeight
      if (hadClamp) el.classList.add('line-clamp-3')
      setHasOverflow(fullHeight > clampedHeight + 2)
    }, [content])

    return (
      <CornerBracketFrame>
        <motion.div layout className="bg-brand-surface border border-brand-border rounded-[2px] card-treatment p-4 flex flex-col h-full" ref={containerRef}>
          <h3 className="text-xs mb-4">[ {title} ]</h3>
          <motion.div layout style={{flex: '1 1 auto'}} className="relative overflow-hidden">
            <p ref={contentRef} className={`text-base text-brand-muted-readable leading-relaxed ${expanded ? '' : 'line-clamp-3'}`}>
              {content}
            </p>
            {!expanded && hasOverflow && <div className="absolute left-0 right-0 bottom-0 h-10 pointer-events-none scrim" />}
          </motion.div>
          {hasOverflow && (
            <div className="mt-4">
                <button
                className={buttonVariants({ variant: 'secondary' })}
                type="button"

                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
              >
                {expanded ? t('focus.showLess') : t('focus.readMore')}
              </button>
            </div>
          )}
        </motion.div>
      </CornerBracketFrame>
    )
  }

  const t = useTranslations('homepage')
  const renderedSections = sections.filter(s => s.content).map(s => <FocusCard key={s.title} title={s.title} content={s.content!} />)

 return(
   <Section>
   <MotionReveal>
    <SectionHeader label={label} title={title} />
    {sections.length > 0 ? (
      <Grid columns={3} className="mt-8">
        {renderedSections}
      </Grid>
   ) : (
    <p className="text-sm text-brand-muted-readable mt-8">{fallback}</p>
   )}
   </MotionReveal>
  </Section>
 )
}

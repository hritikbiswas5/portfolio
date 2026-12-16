'use client'

import Section from "@/components/layout/Section"
import SectionHeader from "@/components/ui/SectionHeader"
import Grid from "@/components/layout/Grid"

import CornerBracketFrame from "@/components/ui/CornerBracketFrame"
import CardSpotlight from "@/components/effects/CardSpotlight"
import MotionReveal from "@/components/shared/MotionReveal"
import { useState, useRef, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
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

type FocusCardProps={
  title:string
  content:string
  readMoreLabel:string
  showLessLabel:string
}

function FocusCard({title,content,readMoreLabel,showLessLabel}:FocusCardProps){
  const [expanded, setExpanded] = useState(false)
  const [hasOverflow, setHasOverflow] = useState(false)
  const contentRef = useRef<HTMLParagraphElement | null>(null)
  const expandedRef = useRef(false)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const check = () => {
      // only measure while the clamp is applied; the button must not vanish while expanded
      if (expandedRef.current) return
      const overflows = el.scrollHeight > el.clientHeight
      if (overflows !== hasOverflow) setHasOverflow(overflows)
    }
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    return () => observer.disconnect()
  }, [content, hasOverflow])

  const toggle = () => {
    expandedRef.current = !expandedRef.current
    setExpanded(expandedRef.current)
  }

  return (
    <CornerBracketFrame>
      <CardSpotlight className="h-full">
      <motion.div layout className="bg-brand-surface border border-brand-border rounded-[2px] card-treatment p-4 flex flex-col h-full">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-brand-muted-readable">{title}</h3>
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
              onClick={toggle}
              aria-expanded={expanded}
            >
              {expanded ? showLessLabel : readMoreLabel}
            </button>
          </div>
        )}
      </motion.div>
      </CardSpotlight>
    </CornerBracketFrame>
  )
}

export default function FocusGrid({data,label,title,fallback,cardLabels}:Props){
  const t = useTranslations('homepage')
  const sections = [
    {title:cardLabels.building,content:data?.building},
    {title:cardLabels.learning,content:data?.learning},
    {title:cardLabels.lookingFor,content:data?.lookingFor}
  ]

  const renderedSections = sections.filter(s => s.content).map(s => (
    <FocusCard
      key={s.title}
      title={s.title}
      content={s.content!}
      readMoreLabel={t('focus.readMore')}
      showLessLabel={t('focus.showLess')}
    />
  ))

 return(
    <Section>
    <MotionReveal>
     <SectionHeader label={label} title={title} />
     {renderedSections.length > 0 ? (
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

'use client'

import { motion, useReducedMotion } from "framer-motion"
import Section from "@/components/layout/Section"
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
 const reduce=useReducedMotion()
 const characters=subtitle?.split("") ?? []

 return(
   <Section spacing="primary" className="min-h-screen flex items-center">
    <div className="grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-12 items-center w-full min-w-0">
     <h1 className="text-[clamp(4rem,9vw,12rem)] font-black leading-[0.9] tracking-[-0.04em] min-w-0 break-words">
      {title}
     </h1>
     <div className="grid max-w-md border border-brand-border bg-brand-surface card-treatment">
      <div className="p-4">
       <p className="text-lg font-heading uppercase tracking-[-0.03em]">
        {reduce ? subtitle : (
         <>
           {characters.map((character,index)=>{
             const key = `${character}-${index}`
             return (
               <motion.span
                 key={key}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 transition={{ delay: index * 0.035, duration: 0.02 }}
               >
                 {character}
               </motion.span>
             )
           })}
           {/* inline cursor sits directly after last character */}
           <motion.span
             aria-hidden="true"
             className="inline-block h-[1em] w-[3px] align-bottom bg-brand-terminal ml-1"
             animate={{ opacity: [1, 0, 1] }}
             transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
           />
         </>
        )}
       </p>
      </div>
      <div className="border-t border-brand-border p-4">
       <p className="text-sm text-brand-muted-readable leading-relaxed">{description}</p>
      </div>
      <div className="border-t border-brand-border p-4">
       <Link href={cta.href} className={buttonVariants()}>
        {cta.label}
       </Link>
      </div>
     </div>
    </div>
    <div className="mt-12">
     {/* metadata typed line with larger text and cursor */}
     <div className="w-full border-t border-b border-brand-border py-3 px-4">
       <p className="font-mono text-sm md:text-base uppercase tracking-[0.1em] text-brand-muted-readable">
         {reduce ? (
           metadata.join(' · ')
         ) : (
           <>
             {metadata.join(' · ').split('').map((ch, i) => (
               <motion.span key={`meta-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02, duration: 0.01 }}>
                 {ch}
               </motion.span>
             ))}
             <motion.span aria-hidden="true" className="inline-block h-[1em] w-[3px] align-bottom bg-brand-terminal ml-1" animate={{ opacity: [1,0,1] }} transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }} />
           </>
         )}
       </p>
     </div>
    </div>
  </Section>
 )
}

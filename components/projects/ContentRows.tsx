'use client'

import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import PortableTextCaseStudy from '@/components/projects/PortableTextCaseStudy'
import type { CaseStudyRow } from '@/lib/splitCaseStudy'

type TagGroup = {
  label: string
  items: string[]
}

export type ContentRow =
  | { id: string; kind: 'text'; title: string; label?: string; text: string }
  | {
      id: string
      kind: 'caseStudy'
      title: string
      label?: string
      blocks: CaseStudyRow['blocks']
    }
  | { id: string; kind: 'tags'; title: string; label?: string; groups: TagGroup[] }

type Props = {
  rows: ContentRow[]
  projectTitle: string
}

function CaseStudyBody({
  blocks,
  projectTitle,
}: {
  blocks: CaseStudyRow['blocks']
  projectTitle: string
}) {
  return (
    <div className="max-w-[70ch] space-y-6">
      <PortableTextCaseStudy value={blocks} altFallback={projectTitle} />
    </div>
  )
}

/**
 * One case-study row: 1px border-top, title left in 4 columns, content right
 * in 8 (stacked below md). Rows enter once with opacity + y. The last row
 * additionally carries the border-bottom closing the stack.
 */
export default function ContentRows({ rows, projectTitle }: Props) {
  const reduce = useReducedMotion() === true

  if (rows.length === 0) return null

  return (
    <div>
      {rows.map((row, index) => {
        const isLast = index === rows.length - 1
        return (
          <motion.div
            key={row.id}
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`border-t border-brand-border ${
              isLast ? 'border-b' : ''
            }`}
          >
            <div className="mx-auto max-w-360 px-6 py-14 md:py-20">
              <div className="grid gap-x-12 gap-y-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  {row.label && <SectionLabel label={row.label} />}
                  <h2
                    id={row.id}
                    className="mt-2 font-heading text-2xl md:text-[1.75rem] font-bold uppercase wrap-break-word scroll-mt-24"
                  >
                    {row.title}
                  </h2>
                </div>
                <div className="md:col-span-8">
                  {row.kind === 'text' && (
                    <p className="max-w-[70ch] font-sans text-base md:text-lg leading-relaxed text-brand-text">
                      {row.text}
                    </p>
                  )}
                  {row.kind === 'caseStudy' && (
                    <CaseStudyBody blocks={row.blocks} projectTitle={projectTitle} />
                  )}
                  {row.kind === 'tags' && (
                    <div className="space-y-6">
                      {row.groups.map(group => (
                        <div key={group.label}>
                          <SectionLabel label={group.label} />
                          <div className="mt-3 flex flex-wrap gap-2">
                            {group.items.map(item => (
                              <span
                                key={item}
                                className="inline-flex border border-brand-border bg-brand-surface px-2 py-1 font-mono text-xs uppercase rounded-[2px]"
                              >
                                [ {item} ]
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

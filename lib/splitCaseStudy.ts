import type { PortableTextBlock } from '@portabletext/react'

export type CaseStudyRow = {
  title: string
  id: string
  blocks: PortableTextBlock[]
}

function blockText(block: PortableTextBlock): string {
  return (block.children ?? [])
    .map((span) => {
      const s = span as { text?: unknown }
      return typeof s.text === 'string' ? s.text : ''
    })
    .join('')
    .trim()
}

function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Splits a case study Portable Text array into display rows at every block
 * with style `h2`. The h2 text becomes the row title and the blocks after it
 * (until the next h2) become the row body. Blocks before the first h2 form an
 * intro row titled with `fallbackTitle`; when there is no h2 at all the whole
 * document is one row titled `fallbackTitle`. Sections with no body blocks
 * are dropped. Each row gets a unique slugified id for deep links.
 */
export function splitCaseStudy(
  blocks: PortableTextBlock[],
  fallbackTitle: string,
  reserved: Iterable<string> = []
): CaseStudyRow[] {
  type Draft = { title: string; blocks: PortableTextBlock[] }

  const intro: PortableTextBlock[] = []
  const sections: Draft[] = []
  let current: Draft | null = null

  for (const block of blocks) {
    if (block._type === 'block' && block.style === 'h2') {
      current = { title: blockText(block) || fallbackTitle, blocks: [] }
      sections.push(current)
    } else if (current) {
      current.blocks.push(block)
    } else {
      intro.push(block)
    }
  }

  const drafts: Draft[] = [
    ...(intro.length > 0 ? [{ title: fallbackTitle, blocks: intro }] : []),
    ...sections
  ]

  const used = new Set<string>(reserved)
  return drafts
    .filter((draft) => draft.blocks.length > 0)
    .map((draft) => {
      const base = slugify(draft.title) || 'case-study'
      let id = base
      let n = 2
      while (used.has(id)) {
        id = `${base}-${n++}`
      }
      used.add(id)
      return { title: draft.title, id, blocks: draft.blocks }
    })
}

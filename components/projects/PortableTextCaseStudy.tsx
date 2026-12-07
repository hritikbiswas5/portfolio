import Image from 'next/image'
import { PortableText } from '@portabletext/react'
import type { PortableTextBlock, PortableTextComponents } from '@portabletext/react'

type ImageType = {
  _type: string
  asset: { url?: string }
  alt?: string
}

// Token-styled rendering of the project case study (Portable Text). Every
// block style, list type, mark and custom object type found in the live
// content is handled explicitly; anything else renders through a safe,
// token-styled fallback instead of unstyled default markup.
//
// Heading levels shift down one step so they nest under the section title
// (h2) of the detail page: PT h1 -> h2, h2 -> h3, h3 -> h4, h4 -> h5.
// `altFallback` supplies descriptive alt text for case-study images that
// were saved without one (falls back to the project title).
function buildComponents(altFallback: string): PortableTextComponents {
  return {
    block: {
      h1: ({ children }) => (
        <h2 className="font-heading text-4xl md:text-5xl font-bold break-words">{children}</h2>
      ),
      h2: ({ children }) => (
        <h3 className="font-heading text-2xl md:text-3xl font-bold break-words">{children}</h3>
      ),
      h3: ({ children }) => (
        <h4 className="font-heading text-xl md:text-2xl font-bold break-words">{children}</h4>
      ),
      h4: ({ children }) => (
        <h5 className="font-heading text-lg font-bold break-words">{children}</h5>
      ),
      blockquote: ({ children }) => (
        <blockquote className="border border-brand-border bg-brand-surface px-4 py-3 font-sans text-base leading-relaxed text-brand-muted-readable">{children}</blockquote>
      ),
      // Fallback for any other block style: a plain body paragraph.
      normal: ({ children }) => (
        <p className="font-sans text-base leading-relaxed text-brand-text break-words">{children}</p>
      )
    },
    list: {
      bullet: ({ children }) => <ul className="list-disc space-y-2 pl-6 font-sans text-base leading-relaxed text-brand-text">{children}</ul>,
      number: ({ children }) => <ol className="list-decimal space-y-2 pl-6 font-sans text-base leading-relaxed text-brand-text">{children}</ol>,
      // Fallback for any other list type: an unnumbered list.
      unknownList: ({ children }) => <ul className="list-disc space-y-2 pl-6 font-sans text-base leading-relaxed text-brand-text">{children}</ul>
    },
    listItem: {
      bullet: ({ children }) => <li className="break-words">{children}</li>,
      number: ({ children }) => <li className="break-words">{children}</li>,
      // Fallback for any other list item style: a plain marker.
      unknownListItem: ({ children }) => <li className="break-words">{children}</li>
    },
    marks: {
      strong: ({ children }) => <strong className="font-semibold text-brand-text">{children}</strong>,
      em: ({ children }) => <em className="italic text-brand-text">{children}</em>,
      code: ({ children }) => <code className="font-mono text-[0.875em] border border-brand-border bg-brand-surface px-1.5 py-0.5 rounded-[2px] break-words">{children}</code>,
      link: ({ children, value }) => (
        <a
          href={value?.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-accent hover:text-brand-accent-dim underline underline-offset-4 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        >
          {children}
        </a>
      ),
      // Fallback for any other mark: render the text without emphasis.
      unknownMark: ({ children }) => <span>{children}</span>
    },
    types: {
      // Fallback for any custom object type not handled explicitly.
      unknownType: ({ value }) => {
        const image = value as unknown as ImageType
        const src = image.asset?.url
        if (image._type === 'image' && src) {
          return (
            <figure className="my-2 border border-brand-border bg-brand-surface">
              <Image src={src} alt={image.alt || altFallback} width={1600} height={900} className="h-auto w-full object-cover" />
            </figure>
          )
        }
        return null
      }
    }
  }
}

export default function PortableTextCaseStudy({ value, altFallback = '' }: { value: PortableTextBlock[]; altFallback?: string }) {
  return <PortableText value={value} components={buildComponents(altFallback)} />
}

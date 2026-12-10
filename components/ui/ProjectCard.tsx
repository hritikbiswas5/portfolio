import Image from "next/image"
import TechnologyTag from "@/components/ui/TechnologyTag"
import Divider from "@/components/ui/Divider"
import LinkArrow from "@/components/ui/LinkArrow"
import CornerBracketFrame from "@/components/ui/CornerBracketFrame"
import CardSpotlight from "@/components/effects/CardSpotlight"

const MAX_VISIBLE_TAGS = 4

type ProjectCardProps={
  title:string
  description:string
  image?:string
  tags:string[]
  status:string
  href:string
  year?:number
  category?:string
  linkLabel:string
  statusLabel:string
  yearLabel:string
  categoryLabel:string
}

export default function ProjectCard({title,description,image,tags,status,href,year,category,linkLabel,statusLabel,yearLabel,categoryLabel}:ProjectCardProps){
  const visibleTags=tags.slice(0,MAX_VISIBLE_TAGS)
  const remainingTags=tags.length-visibleTags.length

  const metadataSegments=[
    year!=null ? `[ ${yearLabel}: ${year} ]` : null,
    category ? `[ ${categoryLabel}: ${category} ]` : null
  ].filter(Boolean)

  return(
    <CornerBracketFrame className="h-full">
      <CardSpotlight className="h-full">
      <article className="relative grid h-full border border-brand-border bg-brand-surface card-treatment has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-brand-accent has-[a:focus-visible]:outline-offset-2">
        {image && (
        <div className="relative w-full aspect-4/3">
            <Image src={image} alt={title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
        </div>
        )}
       <Divider plain />
       <div className="p-4 grid gap-4">
        <h2 className="text-lg font-bold tracking-tight">{title}</h2>
        <p className="text-sm text-brand-muted-readable leading-relaxed line-clamp-3">{description}</p>
        <div className="flex flex-wrap gap-2">
         {visibleTags.map(t=>(<TechnologyTag key={t} label={t}/>))}
         {remainingTags>0 && (<TechnologyTag label={`+${remainingTags}`}/>)}
        </div>
        {metadataSegments.length>0 && (
          <div className="border-t border-brand-border pt-3">
            <p className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
              {metadataSegments.join(' · ')}
            </p>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs">
          <span className="min-w-0" aria-label={`${statusLabel}: ${status}`}>[ {statusLabel}: {status} ]</span>
          <LinkArrow className="shrink-0" href={href}>{linkLabel}</LinkArrow>
        </div>
       </div>
      </article>
      </CardSpotlight>
    </CornerBracketFrame>
  )
}

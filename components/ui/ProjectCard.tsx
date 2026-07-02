import Image from "next/image"
import TechnologyTag from "@/components/ui/TechnologyTag"
import Divider from "@/components/ui/Divider"
import LinkArrow from "@/components/ui/LinkArrow"
import CornerBracketFrame from "@/components/ui/CornerBracketFrame"

type ProjectCardProps={
 title:string
 description:string
 image:string
 tags:string[]
 status:string
 href:string
 linkLabel:string
 statusLabel:string
}

export default function ProjectCard({title,description,image,tags,status,href,linkLabel,statusLabel}:ProjectCardProps){
  return(
    <CornerBracketFrame className="h-full">
     <article className="grid h-full border border-brand-border bg-brand-surface card-treatment">
       {image && (
       <div className="relative w-full aspect-[4/3]">
           <Image src={image} alt={title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
       </div>
       )}
      <Divider />
      <div className="p-4 grid gap-4">
       <h3 className="text-lg font-bold tracking-tight">{title}</h3>
       <p className="text-sm text-brand-muted-readable leading-relaxed line-clamp-3">{description}</p>
       <div className="flex flex-wrap gap-2">
        {tags.map(t=>(<TechnologyTag key={t} label={t}/>))}
       </div>
       <div className="flex items-center justify-between text-xs">
         <span>[ {statusLabel}: {status} ]</span>
        <LinkArrow href={href}>{linkLabel}</LinkArrow>
       </div>
      </div>
     </article>
    </CornerBracketFrame>
  )
}
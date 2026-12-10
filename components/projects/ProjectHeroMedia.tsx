import Image from 'next/image'
import CornerBracketFrame from '@/components/ui/CornerBracketFrame'
import { HeroMedia, type GalleryItem } from '@/components/projects/ProjectGallery'

type Props = {
  hero: GalleryItem | null
  coverUrl?: string
  coverWidth?: number | null
  coverHeight?: number | null
  projectTitle: string
}

/**
 * Hero media block. Uses the first gallery item when available; otherwise
 * falls back to the project cover image contained at its real aspect ratio;
 * renders nothing when neither exists. The hero item is not repeated in the
 * gallery section below.
 */
export default function ProjectHeroMedia({
  hero,
  coverUrl,
  coverWidth,
  coverHeight,
  projectTitle
}: Props) {
  if (hero) {
    return (
      <HeroMedia
        hero={hero}
        projectTitle={projectTitle}
        posterFallback={hero._type === 'galleryVideo' ? coverUrl : undefined}
        posterFallbackWidth={coverWidth}
        posterFallbackHeight={coverHeight}
      />
    )
  }

  if (coverUrl) {
    return (
      <div className="border border-brand-border bg-brand-surface p-4 md:p-6">
        <CornerBracketFrame>
          <div className="mx-auto w-fit max-w-full">
            <Image
              src={coverUrl}
              alt={projectTitle}
              width={coverWidth || 1}
              height={coverHeight || 1}
              sizes="100vw"
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </CornerBracketFrame>
      </div>
    )
  }

  return null
}

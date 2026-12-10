import SectionLabel from '@/components/ui/SectionLabel'
import Divider from '@/components/ui/Divider'
import CornerBracketFrame from '@/components/ui/CornerBracketFrame'
import GalleryLightbox from '@/components/projects/GalleryLightbox'
import GalleryVideo from '@/components/projects/GalleryVideo'

export type GalleryImage = {
  _key: string
  _type: 'image'
  url: string
  width?: number | null
  height?: number | null
  lqip?: string | null
  alt?: string | null
  caption?: string | null
}

export type GalleryVideoItem = {
  _key: string
  _type: 'galleryVideo'
  url: string
  description?: string | null
  caption?: string | null
  posterUrl?: string | null
  posterWidth?: number | null
  posterHeight?: number | null
}

export type GalleryItem = GalleryImage | GalleryVideoItem

type HeroMediaProps = {
  hero: GalleryItem
  projectTitle: string
  /** Poster fallback chain: the video's own poster, else the project cover. */
  posterFallback?: string
  posterFallbackWidth?: number | null
  posterFallbackHeight?: number | null
}

/**
 * First gallery item, rendered directly under the project header. The media is
 * contained and capped at its native width (never upscaled or cropped), in a
 * bordered frame with corner brackets.
 */
export function HeroMedia({
  hero,
  projectTitle,
  posterFallback,
  posterFallbackWidth,
  posterFallbackHeight
}: HeroMediaProps) {
  if (hero._type === 'image') {
    const image = hero
    return (
      <div className="border border-brand-border bg-brand-surface p-4 md:p-6">
        <CornerBracketFrame>
          <GalleryLightbox
            image={image}
            alt={image.alt || image.caption || projectTitle}
            caption={image.caption}
            projectTitle={projectTitle}
            index={1}
            eager
            maxWidthPx={image.width}
          />
        </CornerBracketFrame>
      </div>
    )
  }

  const video = hero
  return (
    <div className="border border-brand-border bg-brand-surface p-4 md:p-6">
      <CornerBracketFrame>
        <GalleryVideo
          item={video}
          projectTitle={projectTitle}
          eager
          posterFallback={posterFallback}
          fallbackPosterWidth={posterFallbackWidth}
          fallbackPosterHeight={posterFallbackHeight}
        />
      </CornerBracketFrame>
      {video.caption && (
        <p className="mt-3 font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
          {video.caption}
        </p>
      )}
    </div>
  )
}

type GalleryProps = {
  label: string
  title: string
  items: GalleryItem[]
  projectTitle: string
}

/**
 * Remaining gallery items (the hero item is already shown above). Images flow
 * in a multi-column layout; videos stay out of the columns and render full
 * width (capped at native width, centered) in their original order.
 */
export default function ProjectGallery({ label, title, items, projectTitle }: GalleryProps) {
  if (items.length === 0) return null

  const images = items.filter((item): item is GalleryImage => item._type === 'image')
  const videos = items.filter((item): item is GalleryVideoItem => item._type === 'galleryVideo')

  return (
    <div className="space-y-4">
      <SectionLabel label={label} />
      <h2 className="text-4xl md:text-5xl font-bold">{title}</h2>
      <Divider />
      <div className="mt-8">
        {images.length > 0 && (
          <div className="columns-1 gap-6 md:columns-2">
            {images.map((image, index) => (
              <div
                key={image._key}
                className="mb-6 break-inside-avoid border border-brand-border bg-brand-surface card-treatment p-2"
              >
                <GalleryLightbox
                  image={image}
                  alt={image.alt || image.caption || projectTitle}
                  caption={image.caption}
                  projectTitle={projectTitle}
                  index={index + 1}
                  eager={index === 0}
                />
              </div>
            ))}
          </div>
        )}
        {videos.map(video => (
          <div
            key={video._key}
            className="mt-6 border border-brand-border bg-brand-surface card-treatment p-2"
          >
            <GalleryVideo item={video} projectTitle={projectTitle} />
            {video.caption && (
              <p className="mt-2 px-1 font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
                {video.caption}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

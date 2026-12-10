'use client'

import { useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import type { GalleryVideoItem } from '@/components/projects/ProjectGallery'

type Props = {
  item: GalleryVideoItem
  projectTitle: string
  /** Eager preload for the hero video. */
  eager?: boolean
  /** Dimensions of the poster fallback chain (the project cover). */
  fallbackPosterWidth?: number | null
  fallbackPosterHeight?: number | null
  /** The project cover URL, used when the video has no poster of its own. */
  posterFallback?: string
}

export default function GalleryVideo({
  item,
  projectTitle,
  eager = false,
  fallbackPosterWidth,
  fallbackPosterHeight,
  posterFallback
}: Props) {
  const t = useTranslations('projects.detail.gallery')
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(containerRef, { amount: 0.25 })
  const reducedMotion = useReducedMotion() === true
  const [paused, setPaused] = useState(false)

  const posterDimensions = item.posterUrl
    ? { width: item.posterWidth, height: item.posterHeight }
    : posterFallback
      ? { width: fallbackPosterWidth, height: fallbackPosterHeight }
      : { width: undefined, height: undefined }

  // Initial wrapper ratio: poster (or cover) dimensions when available, else a
  // 16/9 placeholder so the box doesn't shift when metadata arrives. The real
  // ratio always wins once loadedmetadata fires.
  const [ratio, setRatio] = useState<number>(
    posterDimensions.width && posterDimensions.height
      ? posterDimensions.width / posterDimensions.height
      : 16 / 9
  )
  // Native video width in px. The video is never upscaled past it.
  const [maxWidthPx, setMaxWidthPx] = useState<number | null>(null)

  const handleLoadedMetadata = (event: SyntheticEvent<HTMLVideoElement>) => {
    const video = event.currentTarget
    if (video.videoWidth > 0 && video.videoHeight > 0) {
      setRatio(video.videoWidth / video.videoHeight)
      setMaxWidthPx(video.videoWidth)
    }
  }

  useEffect(() => {
    if (reducedMotion) return
    const video = videoRef.current
    if (!video) return
    if (inView && !paused) {
      void video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [inView, paused, reducedMotion])

  const ariaLabel = item.description || item.caption || projectTitle

  return (
    <div ref={containerRef} className="w-full">
      <div
        className="relative mx-auto w-full"
        style={{
          aspectRatio: `${ratio}`,
          ...(maxWidthPx ? { maxWidth: `${maxWidthPx}px` } : undefined)
        }}
      >
        <video
          ref={videoRef}
          src={item.url}
          poster={item.posterUrl || posterFallback || undefined}
          onLoadedMetadata={handleLoadedMetadata}
          muted
          loop
          playsInline
          preload={eager ? 'auto' : 'metadata'}
          disablePictureInPicture
          disableRemotePlayback
          controls={reducedMotion}
          aria-label={ariaLabel}
          className="block h-auto w-full object-contain"
        />
        {!reducedMotion && (
          <button
            type="button"
            aria-pressed={!paused}
            onClick={() => setPaused(p => !p)}
            className="absolute bottom-2 right-2 cursor-pointer border border-brand-border bg-brand-surface px-2 py-1 font-mono text-[0.6875rem] uppercase tracking-widest text-brand-text transition-colors duration-150 hover:border-brand-text focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            [{paused ? t('play') : t('pause')}]
          </button>
        )}
      </div>
    </div>
  )
}

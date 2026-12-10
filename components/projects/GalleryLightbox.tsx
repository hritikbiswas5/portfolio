'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import type { GalleryImage } from '@/components/projects/ProjectGallery'

type Props = {
  image: GalleryImage
  alt: string
  caption?: string | null
  projectTitle: string
  index: number
  eager: boolean
  /**
   * Native pixel width of the asset. When set, the in-page image is capped at
   * this width (centered, never upscaled or cropped); omitted for the gallery
   * grid where images flow full column width.
   */
  maxWidthPx?: number | null
}

export default function GalleryLightbox({
  image,
  alt,
  caption,
  projectTitle,
  index,
  eager,
  maxWidthPx
}: Props) {
  const t = useTranslations('projects.detail.gallery')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const closeDialog = () => dialogRef.current?.close()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const onClose = () => triggerRef.current?.focus()
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={t('enlargeImage', { project: projectTitle, index })}
        className={`cursor-zoom-in focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent ${
          maxWidthPx ? 'mx-auto block max-w-full' : 'block w-full'
        }`}
      >
        <Image
          src={image.url}
          alt={alt}
          width={image.width || 1}
          height={image.height || 1}
          sizes={maxWidthPx ? '100vw' : '(max-width:768px) 100vw, 50vw'}
          priority={eager}
          loading={eager ? 'eager' : 'lazy'}
          placeholder={image.lqip ? 'blur' : undefined}
          blurDataURL={image.lqip}
          className="h-auto w-full object-contain"
          style={maxWidthPx ? { maxWidth: `${maxWidthPx}px` } : undefined}
        />
      </button>
      <dialog
        ref={dialogRef}
        onClick={event => {
          if (event.target === event.currentTarget) closeDialog()
        }}
        aria-label={alt}
        className="gallery-dialog m-auto"
      >
        <div className="flex flex-col border border-brand-border bg-brand-surface">
          <div className="flex w-full items-center justify-center p-4">
            <Image
              src={image.url}
              alt={alt}
              width={image.width || 1}
              height={image.height || 1}
              sizes="90vw"
              className="max-h-[80vh] w-auto max-w-full object-contain"
            />
          </div>
          {caption && (
            <p className="border-t border-brand-border px-4 py-2 font-mono text-xs uppercase tracking-widest text-brand-muted-readable">
              {caption}
            </p>
          )}
          <div className="flex justify-end border-t border-brand-border p-2">
            <button
              type="button"
              onClick={closeDialog}
              className="cursor-pointer border border-brand-border px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-brand-text transition-colors duration-150 hover:border-brand-text focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
            >
              [ {t('close')} ]
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import {
  PENDING_ATTR,
  PENDING_FAILSAFE_MS,
  SESSION_KEY,
} from '@/lib/headingDecode'

// useLayoutEffect runs before paint, which is what the pending mark needs on
// client-side navigation; it does not exist on the server, so fall back to
// useEffect there (effects do not run during SSR anyway).
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

const MAX_DURATION_MS = 600
/** Per-character scramble time before the left-to-right resolve phase. */
const PER_CHAR_RANDOM_MS = 30
/** The resolve phase always gets at least this much time (600ms cap). */
const MIN_RESOLVE_MS = 120
const FONT_READY_TIMEOUT_MS = 200

type Segment =
  | { type: 'text'; text: string }
  | { type: 'newline' }

/**
 * Split the heading into line segments so the rendered markup keeps the
 * original spaces and line breaks exactly as authored. Characters are
 * wrapped in individual inline-block cells for the width lock.
 */
function toSegments(text: string): Segment[] {
  const segments: Segment[] = []
  let current = ''
  const flush = () => {
    if (current) {
      segments.push({ type: 'text', text: current })
      current = ''
    }
  }
  for (const ch of text) {
    if (ch === '\n') {
      flush()
      segments.push({ type: 'newline' })
    } else {
      current += ch
    }
  }
  flush()
  return segments
}

function isSpace(ch: string): boolean {
  return ch.trim() === ''
}

function randomChar(): string {
  return Math.random() < 0.75
    ? String.fromCharCode(65 + Math.floor(Math.random() * 26))
    : String(1 + Math.floor(Math.random() * 9))
}

type CellPlan = {
  el: HTMLSpanElement
  final: string
  width: number
}

/**
 * One-time "decode" for the hero heading (Pass 2b).
 *
 * The server renders the final heading text as-is, so SSR, SEO, LCP and
 * no-JS visitors get the real heading; the animated visual characters are
 * aria-hidden and a visually-hidden copy carries the final text for screen
 * readers. On mount the heading scrambles from random uppercase letters and
 * digits and resolves left to right, finishing within 600ms.
 *
 * No layout shift: every character cell is locked to its final rendered
 * width (measured in the heading's own font before scrambling) and its
 * content swaps in place. Spaces and line breaks are preserved.
 *
 * Plays once per browser session (sessionStorage, guarded by try/catch);
 * under prefers-reduced-motion the final text renders instantly.
 */
export default function HeadingDecode({
  text,
  className = '',
}: {
  text: string
  className?: string
}) {
  const cellsRef = useRef<HTMLSpanElement[]>([])

  // The layout persists across client-side navigation, so the pre-paint
  // script (rendered once in the locale layout) does not run again. Re-apply
  // the same "decode pending" mark before paint, only when the decode will
  // actually play, so the final name is not visible before the scramble.
  useIsomorphicLayoutEffect(() => {
    if (!text) return
    let reduced = false
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      reduced = true
    }
    if (reduced) return
    let played = false
    try {
      played = sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {
      played = true
    }
    if (played) return
    document.documentElement.setAttribute(PENDING_ATTR, 'pending')
    window.setTimeout(
      () => document.documentElement.removeAttribute(PENDING_ATTR),
      PENDING_FAILSAFE_MS
    )
  }, [text])

  useEffect(() => {
    const reveal = () => document.documentElement.removeAttribute(PENDING_ATTR)

    if (!text) {
      reveal()
      return
    }

    let reduced = false
    try {
      reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      reduced = true
    }
    if (reduced) {
      reveal()
      return
    }

    let played = false
    try {
      played = sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {
      played = true
    }
    if (played) {
      reveal()
      return
    }

    const segments = toSegments(text)

    // Build the character plan in document order: every non-space character
    // gets its cell, final character and a slot for the measured width.
    const plan: CellPlan[] = []
    for (const seg of segments) {
      if (seg.type !== 'text') continue
      for (const ch of seg.text) {
        if (!isSpace(ch)) {
          plan.push({ el: cellsRef.current[plan.length], final: ch, width: 0 })
        }
      }
    }

    let stopped = false
    let raf = 0
    let fontTimer = 0
    const start = () => {
      if (stopped) return
      if (plan.length === 0) {
        reveal()
        return
      }
      for (const p of plan) {
        p.width = p.el.getBoundingClientRect().width
        p.el.style.width = `${p.width}px`
      }
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Storage unavailable (private mode / blocked): the decode may play
        // once per page load, which stays within the visual contract.
      }

      // SSR already renders the final characters, so every cell must be
      // scrambled first (at t=0 nothing can be due yet).
      for (const p of plan) {
        p.el.textContent = randomChar()
      }
      reveal()

      const total = plan.length
      const randomUntil = Math.min(
        MAX_DURATION_MS - MIN_RESOLVE_MS,
        Math.max(120, total * PER_CHAR_RANDOM_MS)
      )
      const perChar = (MAX_DURATION_MS - randomUntil) / total
      const startTime = performance.now()
      let frame = 0

      const step = (now: number) => {
        if (stopped) return
        frame += 1
        const elapsed = now - startTime
        let remaining = 0
        for (let i = 0; i < plan.length; i++) {
          const p = plan[i]
          if (p.el.textContent === p.final) continue
          const deadline = randomUntil + i * perChar
          if (elapsed >= deadline) {
            p.el.textContent = p.final
            p.el.style.width = ''
          } else {
            remaining += 1
            if (frame % 2 === 0) {
              p.el.textContent = randomChar()
            }
          }
        }
        if (remaining === 0) return
        raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }

    // Measure after the webfont is ready (capped) so the width lock uses the
    // heading's own font, not the fallback.
    const fonts = document.fonts
    if (fonts && !stopped) {
      let started = false
      const go = () => {
        if (started || stopped) return
        started = true
        start()
      }
      fonts.ready.then(go).catch(go)
      fontTimer = window.setTimeout(go, FONT_READY_TIMEOUT_MS)
    } else {
      start()
    }

    return () => {
      stopped = true
      window.clearTimeout(fontTimer)
      cancelAnimationFrame(raf)
      reveal()
    }
  }, [text])

  const segments = toSegments(text)
  let cellIndex = 0

  return (
    <>
      <span
        aria-hidden="true"
        data-decode-visual=""
        className={`block min-w-0 ${className}`}
      >
        {segments.map((seg, segIdx) =>
          seg.type === 'newline' ? (
            <br key={`nl-${segIdx}`} />
          ) : (
            <span key={`seg-${segIdx}`} className="whitespace-pre-wrap">
              {seg.text
                .split(/(\s+)/)
                .filter(Boolean)
                .map((token, tokIdx) => {
                  if (isSpace(token)) return token
                  return (
                    <span
                      key={`w-${segIdx}-${tokIdx}`}
                      className="inline-block whitespace-nowrap"
                    >
                      {token.split('').map((ch) => {
                        const idx = cellIndex++
                        return (
                          <span
                            key={`c-${idx}`}
                            ref={(el) => {
                              if (el) cellsRef.current[idx] = el
                            }}
                            className="inline-block overflow-hidden align-baseline"
                          >
                            {ch}
                          </span>
                        )
                      })}
                    </span>
                  )
                })}
            </span>
          )
        )}
      </span>
      <span className="sr-only">{text}</span>
    </>
  )
}

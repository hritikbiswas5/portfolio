'use client'

import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  useAnimationFrame,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import CornerBracketFrame from '@/components/ui/CornerBracketFrame'

// ViewBox cropped to the drawn content: base left edge x = 60, reach-arc
// endpoint x = SHOULDER_X + R_MAX = 338, vertical reference line top at
// y = 20, hatching down to GROUND_Y + 8 = 288. The origin sits 12 units left
// and above the content (VIEW_X0 = 48, VIEW_Y0 = 14), for ~1.5× fill of the
// old 400×320 box. Strokes stay 1px at any scale via vector-effect on every
// element.
const VIEW_X0 = 48
const VIEW_Y0 = 14
const VIEW_W = 302
const VIEW_H = 286
// Right edge of the cropped box; the J1/J2/J3 readouts anchor here.
const VB_W = VIEW_X0 + VIEW_W
const GROUND_Y = 280
// Shoulder pivot (≈30% of the view width).
const SHOULDER_X = 120
const SHOULDER_Y = 244
const L1 = 120
const L2 = 100
const R_MIN = 0.55 * (L1 + L2)
const R_MAX = L1 + L2 - 2
const ALPHA_MIN = 0 // from the +x axis at the shoulder (math convention, y up)
const ALPHA_MAX = (70 * Math.PI) / 180
const SPRING = { stiffness: 90, damping: 22, mass: 0.9 }
const IDLE_MS = 1500
const SWEEP_SECONDS = 12
const DEG = 180 / Math.PI

// Resting target (normalised), used before the first pointer input.
const INITIAL_X = 0.55
const INITIAL_Y = 0.5

type Kin = {
  s: number // upper-arm rotation, SVG convention (deg, clockwise positive)
  e: number // forearm rotation relative to the upper arm, SVG convention (deg)
  w: number // tool rotation relative to the forearm, SVG convention (deg); keeps the tool vertical
  j1: number // readout: shoulder angle from the +x axis, math convention (deg)
  j2: number // readout: elbow angle relative to the upper arm, math convention (deg)
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function norm180(deg: number) {
  const n = ((deg + 180) % 360 + 360) % 360 - 180
  return n
}

/**
 * Two-link inverse kinematics with a single fixed elbow-up branch:
 * shoulder = alpha + beta, beta = acos((L1^2 + d^2 - L2^2) / (2 L1 d)); the
 * forearm folds back by delta - pi with
 * delta = acos((L1^2 + L2^2 - d^2) / (2 L1 L2)), and the tool is counter-rotated
 * by 90 - (shoulder + elbow) in the SVG angle convention so the gripper always
 * points straight down in world space. No branch selection: the target is
 * clamped to the reachable zone (0..70 deg from +x at the shoulder, distance
 * inside [0.55 (L1+L2), L1+L2-2], at least 30 above the ground line) and the
 * same configuration is solved for every target.
 */
function computeIK(x: number, y: number): Kin {
  let a = Math.atan2(SHOULDER_Y - y, x - SHOULDER_X) // math convention, y up
  if (a < ALPHA_MIN) a = ALPHA_MIN
  else if (a > ALPHA_MAX) a = ALPHA_MAX
  let d = Math.hypot(x - SHOULDER_X, y - SHOULDER_Y)
  if (d < R_MIN) d = R_MIN
  else if (d > R_MAX) d = R_MAX
  // Keep the target at least 30 above the ground line.
  const gy = GROUND_Y - 30
  if (SHOULDER_Y - d * Math.sin(a) > gy) {
    d = Math.min(R_MAX, (SHOULDER_Y - gy) / Math.max(Math.sin(a), 1e-6))
    d = Math.max(R_MIN, d)
  }

  const beta = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1))
  const shoulder = a + beta // math angle of the upper arm
  const delta = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1))
  const elbow = delta - Math.PI // math angle of the forearm relative to the upper arm

  const s = -shoulder * DEG // to SVG convention (y down)
  const e = -elbow * DEG
  const w = 90 - (s + e) // keeps the tool vertical in world space

  return { s, e, w: norm180(w), j1: shoulder * DEG, j2: elbow * DEG }
}

/** Bounding box of the reachable zone; normalised pointers map onto it. */
const ZONE: { x0: number; x1: number; y0: number; y1: number } = (() => {
  const corners = [
    { a: ALPHA_MIN, d: R_MIN },
    { a: ALPHA_MIN, d: R_MAX },
    { a: ALPHA_MAX, d: R_MIN },
    { a: ALPHA_MAX, d: R_MAX },
    { a: (ALPHA_MIN + ALPHA_MAX) / 2, d: L1 + L2 },
  ]
  const pts = corners.map((c) => ({
    x: SHOULDER_X + c.d * Math.cos(c.a),
    y: SHOULDER_Y - c.d * Math.sin(c.a),
  }))
  return {
    x0: Math.min(...pts.map((p) => p.x)),
    x1: Math.max(...pts.map((p) => p.x)),
    y0: Math.min(...pts.map((p) => p.y)),
    y1: Math.max(...pts.map((p) => p.y)),
  }
})()

const zonePoint = (u: number, v: number) => ({
  x: ZONE.x0 + u * (ZONE.x1 - ZONE.x0),
  y: ZONE.y0 + v * (ZONE.y1 - ZONE.y0),
})

const INITIAL_TARGET = zonePoint(INITIAL_X, INITIAL_Y)
const INITIAL_KIN = computeIK(INITIAL_TARGET.x, INITIAL_TARGET.y)

/**
 * The hero's signature moment: a Universal Robots–style planar cobot (outlined
 * tubes, round joint caps, tool kept vertical, fixed elbow-up pose) that tracks
 * the pointer (mouse over the hero, touch on this panel) and runs a slow
 * autonomous sweep through the reachable zone when idle. The links are nested
 * transform groups; the sprung TARGET point (not the angles) drives the IK, and
 * per frame only transform attributes plus the J1/J2/J3 readout textContent are
 * written — no per-frame React re-render. Decorative: aria-hidden, fixed pose
 * under prefers-reduced-motion.
 */
export default function RobotArm() {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const inView = useInView(panelRef, { margin: '0px 0px -10% 0px' })

  const springX = useSpring(INITIAL_TARGET.x, SPRING)
  const springY = useSpring(INITIAL_TARGET.y, SPRING)
  const kin = useTransform([springX, springY], ([x, y]: [number, number]) => computeIK(x, y))

  const upperRef = useRef<SVGGElement>(null)
  const forearmRef = useRef<SVGGElement>(null)
  const toolRef = useRef<SVGGElement>(null)
  const j1Ref = useRef<SVGTextElement>(null)
  const j2Ref = useRef<SVGTextElement>(null)
  const j3Ref = useRef<SVGTextElement>(null)

  const lastInput = useRef(-IDLE_MS * 2)
  const sweepPhase = useRef(0)
  const blend = useRef(0)
  const lastTarget = useRef({ ...INITIAL_TARGET })

  useEffect(() => {
    const hero = panelRef.current?.closest('section[data-hero]')
    if (!hero || reduce) return
    const track = (clientX: number, clientY: number) => {
      const r = hero.getBoundingClientRect()
      const u = (clientX - r.left) / r.width
      const v = (clientY - r.top) / r.height
      const t = zonePoint(u, v)
      lastTarget.current = t
      springX.set(t.x)
      springY.set(t.y)
      lastInput.current = performance.now()
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      track(e.clientX, e.clientY)
    }
    const onLeave = () => {
      lastInput.current = -IDLE_MS * 2
    }
    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerleave', onLeave)
    return () => {
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce, springX, springY])

  function onArmPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    const u = (e.clientX - r.left) / r.width
    const v = (e.clientY - r.top) / r.height
    const t = zonePoint(u, v)
    lastTarget.current = t
    springX.set(t.x)
    springY.set(t.y)
    lastInput.current = performance.now()
  }

  function onArmPointerEnd() {
    lastInput.current = performance.now()
  }

  useAnimationFrame((t, delta) => {
    if (reduce || !inView) return
    // Idle sweep through the same reachable zone (ellipse over its bbox).
    if (t - lastInput.current > IDLE_MS) {
      const dt = Math.min(delta, 100) / 1000
      sweepPhase.current += (dt * Math.PI * 2) / SWEEP_SECONDS
      const p = sweepPhase.current
      const sx = ZONE.x0 + ((1 - Math.cos(p)) / 2) * (ZONE.x1 - ZONE.x0)
      const sy = ZONE.y0 + (0.5 - 0.5 * Math.sin(p)) * (ZONE.y1 - ZONE.y0)
      const b = Math.min(1, (blend.current += dt / 0.6))
      springX.set(lastTarget.current.x * (1 - b) + sx * b)
      springY.set(lastTarget.current.y * (1 - b) + sy * b)
    } else {
      blend.current = 0
    }

    const k = kin.get()
    upperRef.current?.setAttribute(
      'transform',
      `translate(${SHOULDER_X} ${SHOULDER_Y}) rotate(${k.s.toFixed(2)})`
    )
    forearmRef.current?.setAttribute('transform', `translate(${L1} 0) rotate(${k.e.toFixed(2)})`)
    toolRef.current?.setAttribute('transform', `translate(${L2} 0) rotate(${k.w.toFixed(2)})`)
    if (j1Ref.current) j1Ref.current.textContent = `J1 ${Math.round(k.j1)}°`
    if (j2Ref.current) j2Ref.current.textContent = `J2 ${Math.round(k.j2)}°`
    if (j3Ref.current) j3Ref.current.textContent = `J3 ${Math.round(k.w)}°`
  })

  const k = INITIAL_KIN

  return (
    <CornerBracketFrame className="w-full h-full">
      <div
        ref={panelRef}
        aria-hidden="true"
        className="relative flex w-full flex-col touch-pan-y select-none border border-brand-border bg-brand-surface card-treatment h-full"
        onPointerMove={onArmPointerMove}
        onPointerUp={onArmPointerEnd}
        onPointerCancel={onArmPointerEnd}
        onPointerLeave={onArmPointerEnd}
      >
        <div className="flex items-center justify-between border-b border-brand-border px-4 py-2">
          <span aria-hidden className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-brand-terminal" />
            <span className="font-mono text-xs uppercase tracking-widest text-brand-muted-readable">[ KINEMATICS · LIVE ]</span>
          </span>
          <span aria-hidden className="flex gap-1">
            <span className="h-2 w-px bg-brand-border" />
            <span className="h-2 w-px bg-brand-border" />
            <span className="h-2 w-px bg-brand-border" />
          </span>
        </div>
        {/* Absolute fill: an intrinsic-aspect SVG as a flex child would grow
            the grid row; wrapping it keeps the panel height driven by the
            left column (lg) or the mobile cap. */}
        <div className="relative min-h-0 flex-1">
          <svg
            viewBox={`${VIEW_X0} ${VIEW_Y0} ${VIEW_W} ${VIEW_H}`}
            className="absolute inset-0 block h-full w-full"
            aria-hidden="true"
          >
          {/* reference grid */}
          <line
            x1="0"
            y1={GROUND_Y}
            x2={VB_W}
            y2={GROUND_Y}
            stroke="var(--color-border)"
            strokeDasharray="2 8"
            opacity="0.4"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={SHOULDER_X}
            y1="20"
            x2={SHOULDER_X}
            y2={GROUND_Y}
            stroke="var(--color-border)"
            strokeDasharray="2 8"
            opacity="0.3"
            vectorEffect="non-scaling-stroke"
          />
          {/* dashed reach arc (max-reach sector, 0..70 degrees at the shoulder) */}
          <path
            d={`M ${SHOULDER_X + R_MAX} ${SHOULDER_Y} A ${R_MAX} ${R_MAX} 0 0 0 ${SHOULDER_X + R_MAX * Math.cos(ALPHA_MAX)} ${SHOULDER_Y - R_MAX * Math.sin(ALPHA_MAX)}`}
            fill="none"
            stroke="var(--color-accent-dim)"
            strokeDasharray="4 6"
            opacity="0.8"
            vectorEffect="non-scaling-stroke"
          />
          {/* ground hatching under the base */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line
              key={i}
              x1={78 + i * 17}
              y1={GROUND_Y}
              x2={72 + i * 17}
              y2={GROUND_Y + 8}
              stroke="var(--color-border)"
              opacity="0.7"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {/* base: wide short pedestal + cylindrical shoulder housing */}
          <rect
            x="60"
            y={GROUND_Y - 14}
            width="120"
            height="14"
            rx="2"
            fill="var(--color-surface)"
            stroke="var(--color-border)"
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x="96"
            y={SHOULDER_Y - 20}
            width="48"
            height={GROUND_Y - 14 - (SHOULDER_Y - 20)}
            rx="8"
            fill="var(--color-surface)"
            stroke="var(--color-border)"
            vectorEffect="non-scaling-stroke"
          />
          {/* upper arm link (rotates about the shoulder) */}
          <g ref={upperRef} transform={`translate(${SHOULDER_X} ${SHOULDER_Y}) rotate(${k.s.toFixed(2)})`}>
            {/* tube, half-height 13, 2px rounded ends */}
            <rect
              x="13"
              y="-13"
              width={L1 - 13}
              height="26"
              rx="2"
              fill="var(--color-surface)"
              stroke="var(--color-accent)"
              vectorEffect="non-scaling-stroke"
            />
            {/* shoulder joint cap (r18): outer ring, inner circle, crosshair */}
            <g>
              <circle r="18" fill="var(--color-surface)" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
              <circle r="11" fill="none" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
              <line x1="-18" y1="0" x2="18" y2="0" stroke="var(--color-accent-dim)" vectorEffect="non-scaling-stroke" />
              <line x1="0" y1="-18" x2="0" y2="18" stroke="var(--color-accent-dim)" vectorEffect="non-scaling-stroke" />
              <circle r="1.5" fill="var(--color-accent)" />
            </g>
            {/* forearm link (rotates about the elbow) */}
            <g ref={forearmRef} transform={`translate(${L1} 0) rotate(${k.e.toFixed(2)})`}>
              {/* tube, half-height 10, 2px rounded ends */}
              <rect
                x="15"
                y="-10"
                width={L2 - 15}
                height="20"
                rx="2"
                fill="var(--color-surface)"
                stroke="var(--color-accent)"
                vectorEffect="non-scaling-stroke"
              />
              {/* elbow joint cap (r15): outer ring, inner circle, crosshair */}
              <g>
                <circle r="15" fill="var(--color-surface)" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
                <circle r="9" fill="none" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
                <line x1="-15" y1="0" x2="15" y2="0" stroke="var(--color-accent-dim)" vectorEffect="non-scaling-stroke" />
                <line x1="0" y1="-15" x2="0" y2="15" stroke="var(--color-accent-dim)" vectorEffect="non-scaling-stroke" />
                <circle r="1.5" fill="var(--color-accent)" />
              </g>
              {/* tool (rotates about the wrist): flange + 2-finger gripper,
                  counter-rotated so it always points straight down */}
              <g ref={toolRef} transform={`translate(${L2} 0) rotate(${k.w.toFixed(2)})`}>
                {/* wrist joint cap (r10): outer ring, inner circle, crosshair */}
                <g>
                  <circle r="10" fill="var(--color-surface)" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
                  <circle r="6" fill="none" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="var(--color-accent-dim)" vectorEffect="non-scaling-stroke" />
                  <line x1="0" y1="-10" x2="0" y2="10" stroke="var(--color-accent-dim)" vectorEffect="non-scaling-stroke" />
                  <circle r="1.5" fill="var(--color-accent)" />
                </g>
                {/* second, smaller wrist cap */}
                <circle cx="13" cy="0" r="3.5" fill="var(--color-surface)" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
                {/* flange + 2-finger gripper (local +x = straight down in world) */}
                <rect x="17" y="-5" width="6" height="10" rx="2" fill="var(--color-surface)" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
                <line x1="23" y1="-6.5" x2="35" y2="-6.5" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
                <line x1="23" y1="6.5" x2="35" y2="6.5" stroke="var(--color-accent)" vectorEffect="non-scaling-stroke" />
              </g>
            </g>
          </g>
          {/* J1/J2/J3 readouts (updated via textContent, no re-render) */}
          <text ref={j1Ref} x={VB_W - 12} y="44" textAnchor="end" fontSize="12" fill="var(--color-muted-readable)" className="font-mono">
            {`J1 ${Math.round(k.j1)}°`}
          </text>
          <text ref={j2Ref} x={VB_W - 12} y="62" textAnchor="end" fontSize="12" fill="var(--color-muted-readable)" className="font-mono">
            {`J2 ${Math.round(k.j2)}°`}
          </text>
          <text ref={j3Ref} x={VB_W - 12} y="80" textAnchor="end" fontSize="12" fill="var(--color-muted-readable)" className="font-mono">
            {`J3 ${Math.round(k.w)}°`}
          </text>
          </svg>
        </div>
      </div>
    </CornerBracketFrame>
  )
}

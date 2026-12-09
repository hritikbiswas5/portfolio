'use client'

import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import CornerBracketFrame from '@/components/ui/CornerBracketFrame'

const VB_W = 400
const VB_H = 280
const BASE_X = 200
const BASE_Y = 246
const L1 = 100
const L2 = 115
const R_MAX = L1 + L2 - 1
const R_MIN = 34
const SPRING = { stiffness: 90, damping: 22, mass: 0.9 }
const IDLE_MS = 1500
const SWEEP_SECONDS = 12

// Resting target (normalised to the hero), used before the first pointer input.
const INITIAL_X = 0.68
const INITIAL_Y = 0.42

type Kin = {
  deg1: number // link1 rotation from the +x axis (deg)
  deg2: number // link2 rotation relative to link1 (deg)
  th1: number // readout: link1 angle from vertical
  th2: number // readout: relative elbow angle
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function fmtDeg(rad: number) {
  const deg = Math.min(999, Math.abs(Math.round((rad * 180) / Math.PI)))
  const s = deg.toString().padStart(3, '0')
  return rad < 0 && deg > 0 ? `-${s}` : s
}

/**
 * Two-link inverse kinematics (law of cosines). The target is clamped to the
 * reachable annulus and the elbow-up configuration is selected, so the arm
 * always stays inside the panel. Returns the two link rotations and the joint
 * readout angles.
 */
function computeIK(rawX: number, rawY: number): Kin {
  const x0 = clamp(rawX, 10, VB_W - 10)
  const y0 = clamp(rawY, 26, BASE_Y - 10)
  let dx = x0 - BASE_X
  let dy = y0 - BASE_Y
  let d = Math.hypot(dx, dy)
  if (d < R_MIN) {
    const s = R_MIN / (d || 1)
    dx *= s
    dy *= s
    d = R_MIN
  } else if (d > R_MAX) {
    const s = R_MAX / d
    dx *= s
    dy *= s
    d = R_MAX
  }
  const tx = BASE_X + dx
  const ty = BASE_Y + dy

  const theta0 = Math.atan2(dy, dx)
  const a1 = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1))
  const phiA = theta0 - a1
  const phiB = theta0 + a1
  const ay = BASE_Y + L1 * Math.sin(phiA)
  const by = BASE_Y + L1 * Math.sin(phiB)
  const phi1 = ay <= by ? phiA : phiB
  const ex = BASE_X + L1 * Math.cos(phi1)
  const ey = BASE_Y + L1 * Math.sin(phi1)
  const phi2 = Math.atan2(ty - ey, tx - ex)

  return {
    deg1: (phi1 * 180) / Math.PI,
    deg2: ((phi2 - phi1) * 180) / Math.PI,
    th1: phi1 + Math.PI / 2,
    th2: phi2 - phi1,
  }
}

const INITIAL_KIN = computeIK(INITIAL_X * VB_W, INITIAL_Y * VB_H)

/**
 * The hero's signature moment: a blueprint-style two-joint arm that tracks the
 * pointer (mouse over the hero, touch on this panel) and runs a slow
 * autonomous sweep when idle. The two links are nested transform groups, so the
 * only per-frame change is a `transform` rotation (plus the live θ readouts),
 * driven by Framer Motion motion values — springs plus transforms — with no
 * per-frame React re-render. Decorative: aria-hidden, static under
 * prefers-reduced-motion.
 */
export default function RobotArm() {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const inView = useInView(panelRef, { margin: '0px 0px -10% 0px' })

  const targetX = useMotionValue(INITIAL_X)
  const targetY = useMotionValue(INITIAL_Y)
  const springX = useSpring(targetX, SPRING)
  const springY = useSpring(targetY, SPRING)
  const kin = useTransform([springX, springY], ([x, y]: [number, number]) =>
    computeIK(x * VB_W, y * VB_H)
  )

  const link1Ref = useRef<SVGGElement>(null)
  const link2Ref = useRef<SVGGElement>(null)
  const th1Ref = useRef<SVGTextElement>(null)
  const th2Ref = useRef<SVGTextElement>(null)

  const lastInput = useRef(-IDLE_MS * 2)
  const sweepPhase = useRef(0)
  const blend = useRef(0)
  const lastTarget = useRef({ x: INITIAL_X, y: INITIAL_Y })

  useEffect(() => {
    const hero = panelRef.current?.closest('section[data-hero]')
    if (!hero || reduce) return
    const track = (clientX: number, clientY: number) => {
      const r = hero.getBoundingClientRect()
      const nx = (clientX - r.left) / r.width
      const ny = (clientY - r.top) / r.height
      lastTarget.current = { x: nx, y: ny }
      targetX.set(nx)
      targetY.set(ny)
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
  }, [reduce, targetX, targetY])

  useAnimationFrame((t, delta) => {
    if (reduce || !inView) return
    if (t - lastInput.current > IDLE_MS) {
      const dt = Math.min(delta, 100) / 1000
      sweepPhase.current += (dt * Math.PI * 2) / SWEEP_SECONDS
      blend.current = Math.min(1, blend.current + dt / 0.6)
      const px = VB_W / 2 + 150 * Math.sin(sweepPhase.current)
      const py = 150 - 55 * Math.cos(sweepPhase.current)
      const b = blend.current
      const lx = lastTarget.current.x * VB_W
      const ly = lastTarget.current.y * VB_H
      targetX.set((lx * (1 - b) + px * b) / VB_W)
      targetY.set((ly * (1 - b) + py * b) / VB_H)
    } else {
      blend.current = 0
    }

    const k = kin.get()
    link1Ref.current?.setAttribute(
      'transform',
      `translate(${BASE_X} ${BASE_Y}) rotate(${k.deg1.toFixed(2)})`
    )
    link2Ref.current?.setAttribute('transform', `rotate(${k.deg2.toFixed(2)})`)
    if (th1Ref.current) th1Ref.current.textContent = `θ1 ${fmtDeg(k.th1)}°`
    if (th2Ref.current) th2Ref.current.textContent = `θ2 ${fmtDeg(k.th2)}°`
  })

  function onArmPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'touch') return
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width
    const ny = (e.clientY - r.top) / r.height
    lastTarget.current = { x: nx, y: ny }
    targetX.set(nx)
    targetY.set(ny)
    lastInput.current = performance.now()
  }

  function onArmPointerEnd() {
    lastInput.current = performance.now()
  }

  const k = INITIAL_KIN

  return (
    <CornerBracketFrame className="w-full">
      <div
        ref={panelRef}
        aria-hidden="true"
        className="relative w-full touch-pan-y select-none border border-brand-border bg-brand-surface card-treatment"
        onPointerMove={onArmPointerMove}
        onPointerUp={onArmPointerEnd}
        onPointerCancel={onArmPointerEnd}
        onPointerLeave={onArmPointerEnd}
      >
        <div className="flex items-center justify-between border-b border-brand-border px-4 py-2">
          <span aria-hidden className="h-1.5 w-1.5 bg-brand-terminal" />
          <span aria-hidden className="flex gap-1">
            <span className="h-2 w-px bg-brand-border" />
            <span className="h-2 w-px bg-brand-border" />
            <span className="h-2 w-px bg-brand-border" />
          </span>
        </div>
        <svg
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          className="block h-[260px] w-full lg:h-auto"
          aria-hidden="true"
        >
          {/* reference grid */}
          <line
            x1="0"
            y1={BASE_Y}
            x2={VB_W}
            y2={BASE_Y}
            stroke="var(--color-border)"
            strokeDasharray="2 8"
            opacity="0.4"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={BASE_X}
            y1="18"
            x2={BASE_X}
            y2={BASE_Y}
            stroke="var(--color-border)"
            strokeDasharray="2 8"
            opacity="0.3"
            vectorEffect="non-scaling-stroke"
          />
          {/* dashed reach-radius arc (full upper semicircle) */}
          <path
            d={`M ${BASE_X - (L1 + L2)} ${BASE_Y} A ${L1 + L2} ${L1 + L2} 0 0 1 ${
              BASE_X + (L1 + L2)
            } ${BASE_Y}`}
            fill="none"
            stroke="var(--color-accent-dim)"
            strokeDasharray="4 6"
            opacity="0.8"
            vectorEffect="non-scaling-stroke"
          />
          {/* base plate + hatching */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line
              key={i}
              x1={156 + i * 17}
              y1={254}
              x2={150 + i * 17}
              y2={262}
              stroke="var(--color-border)"
              opacity="0.7"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <rect
            x="148"
            y={BASE_Y}
            width="104"
            height="8"
            fill="var(--color-surface)"
            stroke="var(--color-border)"
            vectorEffect="non-scaling-stroke"
          />
          {/* base joint crosshair (static mount) */}
          <g>
            <line
              x1={BASE_X - 12}
              y1={BASE_Y}
              x2={BASE_X + 12}
              y2={BASE_Y}
              stroke="var(--color-accent-dim)"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={BASE_X}
              y1={BASE_Y - 12}
              x2={BASE_X}
              y2={BASE_Y + 12}
              stroke="var(--color-accent-dim)"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={BASE_X}
              cy={BASE_Y}
              r="8"
              fill="var(--color-surface)"
              stroke="var(--color-accent)"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={BASE_X} cy={BASE_Y} r="1.5" fill="var(--color-accent)" />
          </g>
          {/* link1: fixed-length link rotated about the base */}
          <g ref={link1Ref} transform={`translate(${BASE_X} ${BASE_Y}) rotate(${k.deg1})`}>
            <line
              x1="0"
              y1="0"
              x2={L1}
              y2="0"
              stroke="var(--color-accent)"
              vectorEffect="non-scaling-stroke"
            />
            {/* elbow joint at the end of link1 */}
            <g transform={`translate(${L1} 0)`}>
              <line
                x1="-12"
                y1="0"
                x2="12"
                y2="0"
                stroke="var(--color-accent-dim)"
                vectorEffect="non-scaling-stroke"
              />
              <line
                x1="0"
                y1="-12"
                x2="0"
                y2="12"
                stroke="var(--color-accent-dim)"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                r="7"
                fill="var(--color-surface)"
                stroke="var(--color-accent)"
                vectorEffect="non-scaling-stroke"
              />
              <circle r="1.5" fill="var(--color-accent)" />
              {/* link2: fixed-length link rotated about the elbow */}
              <g ref={link2Ref} transform={`rotate(${k.deg2})`}>
                <line
                  x1="0"
                  y1="0"
                  x2={L2}
                  y2="0"
                  stroke="var(--color-accent)"
                  vectorEffect="non-scaling-stroke"
                />
                {/* 2-prong end effector at the end of link2 */}
                <g transform={`translate(${L2} 0)`}>
                  <line
                    x1="5"
                    y1="0"
                    x2="20"
                    y2="-6"
                    stroke="var(--color-accent)"
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    x1="5"
                    y1="0"
                    x2="20"
                    y2="6"
                    stroke="var(--color-accent)"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle
                    r="4.5"
                    fill="var(--color-surface)"
                    stroke="var(--color-border)"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle r="1.2" fill="var(--color-accent)" />
                </g>
              </g>
            </g>
          </g>
          <text
            ref={th1Ref}
            x={VB_W - 16}
            y="30"
            textAnchor="end"
            fontSize="12"
            fill="var(--color-muted-readable)"
            className="font-mono"
          >
            {`θ1 ${fmtDeg(k.th1)}°`}
          </text>
          <text
            ref={th2Ref}
            x={VB_W - 16}
            y="48"
            textAnchor="end"
            fontSize="12"
            fill="var(--color-muted-readable)"
            className="font-mono"
          >
            {`θ2 ${fmtDeg(k.th2)}°`}
          </text>
        </svg>
      </div>
    </CornerBracketFrame>
  )
}

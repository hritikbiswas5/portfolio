'use client'

import { FocusEvent, ReactNode, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

type CornerBracketFrameProps = {
  children: ReactNode
  className?: string
}

const brackets = [
  "-left-[2px] -top-[2px] origin-top-left border-l border-t",
  "-right-[2px] -top-[2px] origin-top-right border-r border-t",
  "-bottom-[2px] -left-[2px] origin-bottom-left border-b border-l",
  "-bottom-[2px] -right-[2px] origin-bottom-right border-b border-r"
]

/**
 * Wraps content with four corner marks drawn 2px outside the frame edge so
 * they frame the card instead of overlapping media. Ancestors must not clip
 * horizontally (`overflow-hidden`), or the outer marks get cut off.
 */
export default function CornerBracketFrame({ children, className = "" }: CornerBracketFrameProps) {
  const reduce = useReducedMotion()
  const [focused, setFocused] = useState(false)

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setFocused(false)
    }
  }

  return (
    <motion.div
      layout
      variants={{
      rest: { y: 0 },
      active: { y: -2 }
      }}
      className={`relative ${className}`}
      initial="rest"
      animate={focused ? "active" : "rest"}
      whileHover={reduce ? undefined : "active"}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={handleBlur}
      transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
    >
      {children}
      {brackets.map((position) => (
        <motion.span
          key={position}
          aria-hidden="true"
          className={`pointer-events-none absolute h-3 w-3 border-brand-accent ${position}`}
          variants={{
            rest: { opacity: 0, scale: 0 },
            active: { opacity: 1, scale: 1 }
          }}
          transition={reduce ? { duration: 0 } : { duration: 0.16, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  )
}

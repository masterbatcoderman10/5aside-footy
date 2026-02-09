"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"
import { GoalpostSvg } from "@/components/atoms/goalpost-svg"
import { FootballSvg } from "@/components/atoms/football-svg"

interface GoalAnimationProps {
  /** Trigger animation when true */
  animate: boolean
  /** Callback when animation completes */
  onComplete: () => void
  /** Additional class names */
  className?: string
}

/**
 * Animated goal scoring visualization.
 * Ball flies from bottom into the net when triggered.
 */
export function GoalAnimation({
  animate,
  onComplete,
  className,
}: GoalAnimationProps) {
  const [isAnimating, setIsAnimating] = React.useState(false)
  const [animationId, setAnimationId] = React.useState(0)

  // Handle animation trigger
  React.useEffect(() => {
    if (animate && !isAnimating) {
      setIsAnimating(true)
      setAnimationId((prev) => prev + 1)
    }
  }, [animate, isAnimating])

  const handleAnimationComplete = () => {
    setIsAnimating(false)
    onComplete()
  }

  // Ball trajectory animation config (400ms total)
  const ballVariants = {
    initial: {
      y: "100%",
      x: "0%",
      scale: 0.9,
      opacity: 1,
    },
    animate: {
      y: ["100%", "40%", "15%"],
      x: ["0%", "5%", "-2%"],
      scale: [0.9, 1, 0.6],
      opacity: [1, 1, 0],
      transition: {
        duration: 0.4,
        ease: "easeOut" as const,
        times: [0, 0.5, 1],
      },
    },
  }

  // Net ripple effect on impact
  const netRippleVariants = {
    initial: { scale: 1, opacity: 0 },
    animate: {
      scale: [1, 1.02, 1],
      opacity: [0, 0.3, 0],
      transition: {
        duration: 0.3,
        delay: 0.25,
        ease: "easeOut" as const,
      },
    },
  }

  return (
    <div className={cn("relative w-full h-full", className)}>
      {/* Goalpost */}
      <div className="absolute inset-0 flex items-center justify-center">
        <GoalpostSvg width="100%" height="100%" className="max-w-[280px]" />
      </div>

      {/* Net ripple effect */}
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            key={`ripple-${animationId}`}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            variants={netRippleVariants}
            initial="initial"
            animate="animate"
          >
            <div className="w-24 h-16 rounded-full bg-primary/20 blur-md" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated ball */}
      <AnimatePresence mode="wait">
        {isAnimating && (
          <motion.div
            key={`ball-${animationId}`}
            className="absolute left-1/2 -translate-x-1/2 bottom-0"
            variants={ballVariants}
            initial="initial"
            animate="animate"
            onAnimationComplete={handleAnimationComplete}
          >
            <FootballSvg size="lg" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export type { GoalAnimationProps }

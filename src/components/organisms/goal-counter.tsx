"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { Icon, Minus } from "@/components/atoms/icon"
import { GoalpostSvg } from "@/components/atoms/goalpost-svg"
import { FootballSvg } from "@/components/atoms/football-svg"
import { MilestoneParticles } from "@/components/molecules/milestone-particles"

interface GoalCounterProps {
  /** Current goal count */
  value: number
  /** Callback when value changes */
  onChange: (value: number) => void
  /** Maximum allowed goals */
  max?: number
  /** Additional class names */
  className?: string
}

/**
 * Get milestone level based on goal count.
 * Returns null if not at a milestone, or 1/2/3 for hat-trick/double/triple.
 */
function getMilestoneLevel(goals: number): 1 | 2 | 3 | null {
  if (goals >= 9 && goals % 3 === 0) return 3
  if (goals === 6) return 2
  if (goals === 3) return 1
  return null
}

/**
 * Get text color class based on goal count for milestone progression.
 */
function getMilestoneColor(goals: number): string {
  if (goals >= 9) return "text-bronze-600"
  if (goals >= 6) return "text-bronze-500"
  if (goals >= 3) return "text-bronze-400"
  return "text-foreground"
}

/**
 * Interactive goal counter with goalpost animation.
 * Tap the goalpost to score - ball animates into net.
 * Milestone celebrations at 3, 6, 9+ goals with particles.
 */
export function GoalCounter({
  value,
  onChange,
  max = 99,
  className,
}: GoalCounterProps) {
  // Animation state
  const [isAnimating, setIsAnimating] = React.useState(false)
  const [triggerBall, setTriggerBall] = React.useState(false)
  const [showMilestone, setShowMilestone] = React.useState(false)
  const [milestoneLevel, setMilestoneLevel] = React.useState<1 | 2 | 3 | null>(null)
  const [ballId, setBallId] = React.useState(0)

  // Queue for rapid taps
  const queueRef = React.useRef(0)

  // Handle goalpost tap - increment with animation
  const handleIncrement = () => {
    if (value >= max) return

    if (isAnimating) {
      // Queue the tap for later
      queueRef.current += 1
      return
    }

    // Start animation
    setIsAnimating(true)
    setBallId((prev) => prev + 1)
    setTriggerBall(true)
  }

  // Handle ball animation complete
  const handleBallComplete = () => {
    setTriggerBall(false)

    // Increment the value
    const newValue = value + 1
    onChange(newValue)

    // Check for milestone
    const milestone = getMilestoneLevel(newValue)
    if (milestone) {
      setMilestoneLevel(milestone)
      setShowMilestone(true)
    } else {
      // No milestone, check queue
      processQueue()
    }
  }

  // Handle milestone animation complete
  const handleMilestoneComplete = () => {
    setShowMilestone(false)
    setMilestoneLevel(null)
    processQueue()
  }

  // Process queued taps
  const processQueue = () => {
    if (queueRef.current > 0 && value < max) {
      queueRef.current -= 1
      setBallId((prev) => prev + 1)
      setTriggerBall(true)
    } else {
      setIsAnimating(false)
      queueRef.current = 0
    }
  }

  // Handle decrement (no animation)
  const handleDecrement = () => {
    if (value > 0) {
      onChange(value - 1)
    }
  }

  // Spring animation config
  const springConfig = {
    type: "spring" as const,
    stiffness: 300,
    damping: 25,
  }

  // Ball trajectory animation
  const ballVariants = {
    initial: {
      y: 60,
      x: 0,
      scale: 0.9,
      opacity: 1,
    },
    animate: {
      y: [60, 20, -20],
      x: [0, 8, -4],
      scale: [0.9, 1, 0.5],
      opacity: [1, 1, 0],
    },
  }

  // Number animation variants
  const numberVariants = {
    enter: {
      y: 20,
      opacity: 0,
      scale: 0.8,
    },
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
    },
    exit: {
      y: -20,
      opacity: 0,
      scale: 0.8,
    },
  }

  // Glow effect for milestones
  const glowVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: {
      opacity: [0, 0.5, 0.3, 0],
      scale: [0.8, 1.2, 1.1, 1],
    },
  }

  const colorClass = getMilestoneColor(value)

  return (
    <div className={cn("flex flex-col items-center gap-4 w-full", className)}>
      {/* Goalpost tap target */}
      <div className="relative w-full max-w-[240px] aspect-[5/3]">
        {/* Milestone particles */}
        <MilestoneParticles
          trigger={showMilestone}
          level={milestoneLevel || 1}
          onComplete={handleMilestoneComplete}
        />

        {/* Milestone glow effect */}
        <AnimatePresence>
          {showMilestone && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              variants={glowVariants}
              initial="initial"
              animate="animate"
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div
                className="w-32 h-24 rounded-full blur-xl"
                style={{
                  background: `radial-gradient(circle, var(--bronze-400) 0%, transparent 70%)`,
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Goalpost - clickable */}
        <button
          type="button"
          onClick={handleIncrement}
          disabled={value >= max}
          className={cn(
            "relative w-full h-full cursor-pointer transition-transform",
            "hover:scale-[1.02] active:scale-[0.98]",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            "rounded-lg"
          )}
          aria-label="Tap to score a goal"
        >
          <GoalpostSvg width="100%" height="100%" />
        </button>

        {/* Animated ball */}
        <AnimatePresence mode="wait">
          {triggerBall && (
            <motion.div
              key={`ball-${ballId}`}
              className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none"
              variants={ballVariants}
              initial="initial"
              animate="animate"
              transition={{
                duration: 0.4,
                ease: "easeOut",
                times: [0, 0.5, 1],
              }}
              onAnimationComplete={handleBallComplete}
            >
              <FootballSvg size="lg" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Goal count display */}
      <div className="flex flex-col items-center gap-2">
        <Typography
          variant="micro"
          className="uppercase tracking-widest text-muted-foreground"
        >
          Goals
        </Typography>

        {/* Animated number */}
        <div
          className="relative flex items-center justify-center overflow-hidden"
          style={{ perspective: "100px", minWidth: "80px", height: "64px" }}
        >
          <AnimatePresence mode="popLayout">
            <motion.span
              key={value}
              className={cn(
                "text-6xl font-bold tabular-nums transition-colors duration-300",
                colorClass,
                showMilestone && "drop-shadow-[0_0_12px_var(--bronze-400)]"
              )}
              variants={numberVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={springConfig}
            >
              {value}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Hint text */}
        <Typography variant="micro" className="text-muted-foreground/60">
          Tap goalpost to add
        </Typography>
      </div>

      {/* Decrement button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, ...springConfig }}
      >
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={handleDecrement}
          disabled={value <= 0}
          aria-label="Decrease goals"
          className={cn(
            "h-12 w-12 rounded-full border-2 border-border/50 bg-background/50",
            "transition-all duration-150",
            "hover:border-destructive/50 hover:bg-destructive/10",
            "active:scale-95 active:bg-destructive/20",
            "disabled:opacity-30 disabled:hover:border-border/50 disabled:hover:bg-background/50"
          )}
        >
          <Icon icon={Minus} size="lg" />
        </Button>
      </motion.div>
    </div>
  )
}

export type { GoalCounterProps }

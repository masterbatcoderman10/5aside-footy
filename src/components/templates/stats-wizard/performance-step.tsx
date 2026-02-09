"use client"

import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Typography } from "@/components/atoms/typography"
import { GoalCounter } from "@/components/organisms/goal-counter"
import { AnimatedCounter } from "@/components/molecules/animated-counter"

interface PerformanceStepProps {
  /** Number of goals scored */
  goals: number
  /** Number of assists made */
  assists: number
  /** Match score for reference display */
  matchScore: { home: number; away: number }
  /** Callback when goals value changes */
  onGoalsChange: (goals: number) => void
  /** Callback when assists value changes */
  onAssistsChange: (assists: number) => void
  /** Additional class names */
  className?: string
}

// Spring animation config
const springConfig = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
}

/**
 * Performance step for the Stats Logging wizard (Screen 2).
 * Features an interactive goalpost animation for goals and
 * a standard counter for assists.
 */
export function PerformanceStep({
  goals,
  assists,
  matchScore,
  onGoalsChange,
  onAssistsChange,
  className,
}: PerformanceStepProps) {
  // Max goals is total match score
  const maxGoals = matchScore.home + matchScore.away

  return (
    <div className={cn("flex flex-col flex-1 min-h-0", className)}>
      {/* Goals Section - ~55% */}
      <div className="flex flex-[1.1] items-center justify-center px-4 py-4">
        <GoalCounter
          value={goals}
          onChange={onGoalsChange}
          max={maxGoals}
        />
      </div>

      {/* Divider */}
      <div className="relative flex h-px items-center justify-center mx-6">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <motion.div
          className="relative z-10 rounded-full bg-background px-4 py-1"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={springConfig}
        >
          <Typography variant="micro" className="text-muted-foreground/80">
            +
          </Typography>
        </motion.div>
      </div>

      {/* Assists Section - ~45% */}
      <div className="flex flex-1 items-center justify-center px-4 py-4">
        <AnimatedCounter
          label="Assists"
          value={assists}
          onChange={onAssistsChange}
          size="lg"
          showButtons={true}
        />
      </div>

      {/* Match Score Reference */}
      <motion.div
        className="flex items-center justify-center gap-3 border-t border-border/50 bg-muted/30 py-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, ...springConfig }}
      >
        <Typography variant="micro" className="text-muted-foreground">
          Match Score:
        </Typography>
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm font-semibold text-foreground">
            {matchScore.home}
          </span>
          <span className="text-xs text-muted-foreground">-</span>
          <span className="font-mono text-sm font-semibold text-foreground">
            {matchScore.away}
          </span>
        </div>
      </motion.div>
    </div>
  )
}

export type { PerformanceStepProps }

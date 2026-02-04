"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"
import { Typography } from "@/components/atoms/typography"
import { AnimatedCounter } from "@/components/molecules/animated-counter"

interface SplitCounterProps {
  /** Label for the top counter */
  topLabel: string
  /** Value for the top counter */
  topValue: number
  /** Callback when top value changes */
  onTopChange: (value: number) => void
  /** Label for the bottom counter */
  bottomLabel: string
  /** Value for the bottom counter */
  bottomValue: number
  /** Callback when bottom value changes */
  onBottomChange: (value: number) => void
  /** Optional match score reference display */
  matchScore?: { home: number; away: number }
  /** Additional class names */
  className?: string
}

type FocusedSection = "top" | "bottom" | null

/**
 * Split screen counter layout for Goals/Assists entry.
 * Features tap-to-focus interaction with only one section
 * showing +/- buttons at a time.
 */
export function SplitCounter({
  topLabel,
  topValue,
  onTopChange,
  bottomLabel,
  bottomValue,
  onBottomChange,
  matchScore,
  className,
}: SplitCounterProps) {
  const [focused, setFocused] = React.useState<FocusedSection>("top")

  const handleTopFocus = () => {
    setFocused("top")
  }

  const handleBottomFocus = () => {
    setFocused("bottom")
  }

  // Spring animation for section expansion
  const springConfig = {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
  }

  // Section styling based on focus state
  const getSectionClasses = (section: "top" | "bottom") => {
    const isFocused = focused === section
    return cn(
      "relative flex flex-1 min-h-0 cursor-pointer flex-col items-center justify-center overflow-hidden",
      "transition-all duration-300 ease-out",
      isFocused
        ? "bg-gradient-to-b from-primary/5 to-transparent"
        : "bg-transparent opacity-70 hover:opacity-90"
    )
  }

  return (
    <div className={cn("flex flex-1 min-h-0 flex-col", className)}>
      {/* Top Section - Goals */}
      <motion.div
        className={getSectionClasses("top")}
        onClick={handleTopFocus}
        transition={springConfig}
      >
        {/* Focus indicator line */}
        <AnimatePresence>
          {focused === "top" && (
            <motion.div
              className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-full bg-primary"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={springConfig}
            />
          )}
        </AnimatePresence>

        {/* Subtle glow effect when focused */}
        <AnimatePresence>
          {focused === "top" && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatedCounter
          label={topLabel}
          value={topValue}
          onChange={onTopChange}
          showButtons={focused === "top"}
          size="lg"
        />

        {/* Tap hint when not focused */}
        <AnimatePresence>
          {focused !== "top" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute bottom-4"
            >
              <Typography variant="micro" className="text-muted-foreground/60">
                Tap to edit
              </Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Divider */}
      <div className="relative flex h-px items-center justify-center">
        <div className="absolute inset-x-8 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <motion.div
          className="relative z-10 rounded-full bg-background px-4 py-1"
          animate={{
            y: focused === "top" ? 4 : focused === "bottom" ? -4 : 0,
          }}
          transition={springConfig}
        >
          <Typography variant="micro" className="text-muted-foreground/80">
            +
          </Typography>
        </motion.div>
      </div>

      {/* Bottom Section - Assists */}
      <motion.div
        className={getSectionClasses("bottom")}
        onClick={handleBottomFocus}
        transition={springConfig}
      >
        {/* Focus indicator line */}
        <AnimatePresence>
          {focused === "bottom" && (
            <motion.div
              className="absolute bottom-0 left-1/2 h-1 w-16 -translate-x-1/2 rounded-full bg-primary"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={springConfig}
            />
          )}
        </AnimatePresence>

        {/* Subtle glow effect when focused */}
        <AnimatePresence>
          {focused === "bottom" && (
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatedCounter
          label={bottomLabel}
          value={bottomValue}
          onChange={onBottomChange}
          showButtons={focused === "bottom"}
          size="lg"
        />

        {/* Tap hint when not focused */}
        <AnimatePresence>
          {focused !== "bottom" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-4"
            >
              <Typography variant="micro" className="text-muted-foreground/60">
                Tap to edit
              </Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Optional Match Score Reference */}
      {matchScore && (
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
      )}
    </div>
  )
}

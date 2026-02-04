"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Typography } from "@/components/atoms/typography"

interface GoalCarouselProps {
  goalCount: number
  selectedGoalNumber: number | null
  onSelectGoal: (goalNumber: number) => void
  className?: string
}

/**
 * Horizontal tap-to-select carousel for choosing best goal when multiple scored.
 * Shows numbered cards from 1 to goalCount.
 * Selected card: teal fill, scale-105
 * Horizontal scroll if > 4 goals
 */
export function GoalCarousel({
  goalCount,
  selectedGoalNumber,
  onSelectGoal,
  className,
}: GoalCarouselProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [showLeftFade, setShowLeftFade] = React.useState(false)
  const [showRightFade, setShowRightFade] = React.useState(false)

  const checkOverflow = React.useCallback(() => {
    const container = containerRef.current
    if (!container) return

    const hasOverflowLeft = container.scrollLeft > 0
    const hasOverflowRight =
      container.scrollLeft < container.scrollWidth - container.clientWidth - 1

    setShowLeftFade(hasOverflowLeft)
    setShowRightFade(hasOverflowRight)
  }, [])

  React.useEffect(() => {
    checkOverflow()
    window.addEventListener("resize", checkOverflow)
    return () => window.removeEventListener("resize", checkOverflow)
  }, [checkOverflow, goalCount])

  const handleScroll = () => {
    checkOverflow()
  }

  // Scroll selected goal into view when selection changes
  React.useEffect(() => {
    if (selectedGoalNumber && containerRef.current) {
      const selectedElement = containerRef.current.querySelector(
        `[data-goal-number="${selectedGoalNumber}"]`
      )
      selectedElement?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      })
    }
  }, [selectedGoalNumber])

  if (goalCount <= 0) return null

  const goalNumbers = Array.from({ length: goalCount }, (_, i) => i + 1)

  return (
    <div className={cn("relative", className)}>
      {/* Left fade indicator */}
      {showLeftFade && (
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-6 bg-gradient-to-r from-background to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Right fade indicator */}
      {showRightFade && (
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-6 bg-gradient-to-l from-background to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Label */}
      <Typography variant="caption" className="mb-3 block text-muted-foreground">
        Which goal was your best?
      </Typography>

      {/* Carousel */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        role="listbox"
        aria-label="Select your best goal"
        className={cn(
          "flex gap-3 overflow-x-auto pb-2 scrollbar-hide",
          goalCount <= 4 && "justify-center"
        )}
      >
        {goalNumbers.map((goalNumber) => {
          const isSelected = selectedGoalNumber === goalNumber
          return (
            <motion.button
              key={goalNumber}
              type="button"
              role="option"
              aria-selected={isSelected}
              data-goal-number={goalNumber}
              onClick={() => onSelectGoal(goalNumber)}
              whileTap={{ scale: 0.95 }}
              animate={{
                scale: isSelected ? 1.05 : 1,
              }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
              }}
              className={cn(
                "relative flex-shrink-0 flex flex-col items-center justify-center",
                "w-20 h-24 rounded-2xl border-2 transition-colors duration-200",
                "ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isSelected
                  ? "bg-primary border-primary text-primary-foreground shadow-lg"
                  : "bg-card border-border text-foreground hover:border-primary/50 hover:bg-muted/50"
              )}
            >
              {/* Goal number */}
              <Typography
                variant="display"
                className={cn(
                  "transition-colors duration-200",
                  isSelected ? "text-primary-foreground" : "text-foreground"
                )}
              >
                {goalNumber}
              </Typography>

              {/* Label */}
              <Typography
                variant="micro"
                className={cn(
                  "transition-colors duration-200",
                  isSelected ? "text-primary-foreground/80" : "text-muted-foreground"
                )}
              >
                Goal
              </Typography>

              {/* Selection indicator ring */}
              {isSelected && (
                <motion.div
                  layoutId="goal-selection-ring"
                  className="absolute inset-0 rounded-2xl ring-2 ring-primary ring-offset-2 ring-offset-background"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 30,
                  }}
                />
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export type { GoalCarouselProps }

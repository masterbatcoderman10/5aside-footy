"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Pill } from "@/components/atoms/pill"

const GOAL_PRESETS = ["Rocket", "Curler", "Tap-in", "Header", "Solo run", "Messy"] as const

type GoalPreset = (typeof GOAL_PRESETS)[number]

interface PresetPillGroupProps {
  presets?: string[]
  selectedPreset: string | null
  onSelect: (preset: string | null) => void
  className?: string
}

/**
 * Horizontal scrollable preset pills for goal descriptions.
 * Single selection with toggle behavior (tap again to deselect).
 */
export function PresetPillGroup({
  presets = [...GOAL_PRESETS],
  selectedPreset,
  onSelect,
  className,
}: PresetPillGroupProps) {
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
  }, [checkOverflow, presets])

  const handleScroll = () => {
    checkOverflow()
  }

  const handleSelect = (preset: string) => {
    // Toggle behavior: tap again to deselect
    if (selectedPreset === preset) {
      onSelect(null)
    } else {
      onSelect(preset)
    }
  }

  return (
    <div className={cn("relative", className)}>
      {/* Left fade indicator */}
      {showLeftFade && (
        <div
          className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-8 bg-gradient-to-r from-background to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Right fade indicator */}
      {showRightFade && (
        <div
          className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-8 bg-gradient-to-l from-background to-transparent"
          aria-hidden="true"
        />
      )}

      <div
        ref={containerRef}
        onScroll={handleScroll}
        role="listbox"
        aria-label="Goal type presets"
        className="flex flex-row gap-2 overflow-x-auto py-2 scrollbar-hide"
      >
        {presets.map((preset) => (
          <Pill
            key={preset}
            label={preset}
            selected={selectedPreset === preset}
            onSelectionChange={() => handleSelect(preset)}
            role="option"
            aria-selected={selectedPreset === preset}
          />
        ))}
      </div>
    </div>
  )
}

export { GOAL_PRESETS }
export type { PresetPillGroupProps, GoalPreset }

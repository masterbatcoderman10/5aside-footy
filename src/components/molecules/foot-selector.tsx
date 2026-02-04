"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"

type FootOption = "left" | "right" | "header"

const FOOT_OPTIONS: { value: FootOption; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "header", label: "Header" },
]

interface FootSelectorProps {
  value: FootOption | null
  onChange: (value: FootOption | null) => void
  className?: string
}

/**
 * Three-option segmented control for selecting foot used for a goal.
 * Optional field - tap again to deselect.
 * Uses Pill atom styling in a segmented control layout.
 */
export function FootSelector({
  value,
  onChange,
  className,
}: FootSelectorProps) {
  const handleSelect = (option: FootOption) => {
    // Toggle behavior: tap again to deselect
    if (value === option) {
      onChange(null)
    } else {
      onChange(option)
    }
  }

  return (
    <div
      role="radiogroup"
      aria-label="Foot used for goal"
      className={cn(
        "flex w-full rounded-full bg-muted/60 p-1",
        className
      )}
    >
      {FOOT_OPTIONS.map((option) => {
        const isSelected = value === option.value
        return (
          <Button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => handleSelect(option.value)}
            variant="ghost"
            size="sm"
            className={cn(
              "flex-1 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
              "ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "active:scale-[0.97]",
              isSelected
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-transparent text-muted-foreground hover:bg-muted/80"
            )}
          >
            {option.label}
          </Button>
        )
      })}
    </div>
  )
}

export { FOOT_OPTIONS }
export type { FootSelectorProps, FootOption }

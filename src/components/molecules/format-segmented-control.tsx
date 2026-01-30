"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type MatchFormat = "5-a-side" | "6-a-side" | "7-a-side"

const MATCH_FORMATS: MatchFormat[] = ["5-a-side", "6-a-side", "7-a-side"]

interface FormatSegmentedControlProps {
  value: MatchFormat
  onChange: (format: MatchFormat) => void
  className?: string
}

export function FormatSegmentedControl({
  value,
  onChange,
  className,
}: FormatSegmentedControlProps) {
  return (
    <div
      role="radiogroup"
      className={cn(
        "flex w-full rounded-lg bg-muted p-1",
        className
      )}
    >
      {MATCH_FORMATS.map((format) => {
        const isSelected = value === format
        return (
          <button
            key={format}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(format)}
            className={cn(
              "flex-1 rounded-md px-4 py-2 text-sm font-medium transition-all duration-200",
              "active:scale-[0.98]",
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-transparent text-muted-foreground hover:bg-muted/80"
            )}
          >
            {format}
          </button>
        )
      })}
    </div>
  )
}

export type { MatchFormat, FormatSegmentedControlProps }

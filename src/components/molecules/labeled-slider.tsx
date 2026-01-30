"use client"

import { Slider } from "@/components/atoms/slider"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface LabelConfig {
  value: number
  label: string
  emoji?: string
}

interface LabeledSliderProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  labels: LabelConfig[]
  title?: string
  className?: string
}

/**
 * Find the closest matching label for the current value.
 * Returns the label with the highest value that is <= current value.
 */
function findClosestLabel(value: number, labels: LabelConfig[]): LabelConfig | null {
  if (labels.length === 0) return null

  // Sort labels by value ascending
  const sortedLabels = [...labels].sort((a, b) => a.value - b.value)

  // Find the label with the highest value <= current value
  let closestLabel: LabelConfig | null = null
  for (const label of sortedLabels) {
    if (label.value <= value) {
      closestLabel = label
    } else {
      break
    }
  }

  return closestLabel
}

export function LabeledSlider({
  value,
  onChange,
  min = 1,
  max = 5,
  step = 1,
  labels,
  title,
  className,
}: LabeledSliderProps) {
  const currentLabel = findClosestLabel(value, labels)

  return (
    <div className={cn("space-y-3", className)}>
      {title && (
        <Typography variant="label">{title}</Typography>
      )}
      <Slider
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        showValueLabel={false}
      />
      {currentLabel && (
        <Typography variant="body" className="text-primary text-center">
          {currentLabel.label}
          {currentLabel.emoji && (
            <span className="ml-2 text-lg">{currentLabel.emoji}</span>
          )}
        </Typography>
      )}
    </div>
  )
}

// Pre-configured label sets for convenience
export const intensityLabels: LabelConfig[] = [
  { value: 1, label: "Very Light", emoji: "😴" },
  { value: 2, label: "Light", emoji: "🙂" },
  { value: 3, label: "Moderate", emoji: "😊" },
  { value: 4, label: "High", emoji: "💪" },
  { value: 5, label: "Intense", emoji: "🔥" },
]

export const oppositionLabels: LabelConfig[] = [
  { value: 1, label: "Beginners", emoji: "🌱" },
  { value: 2, label: "Below Average", emoji: "📈" },
  { value: 3, label: "Average", emoji: "⚖️" },
  { value: 4, label: "Above Average", emoji: "💪" },
  { value: 5, label: "Pros", emoji: "🏆" },
]

export type { LabelConfig, LabeledSliderProps }

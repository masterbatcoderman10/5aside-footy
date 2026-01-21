import * as React from "react"

import { Slider } from "@/components/atoms/slider"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface RatingGaugeProps {
  label: string
  value?: number
  defaultValue?: number
  min?: number
  max?: number
  step?: number
  onChange?: (value: number) => void
  className?: string
}

export function RatingGauge({
  label,
  value,
  defaultValue = 3,
  min = 1,
  max = 5,
  step = 1,
  onChange,
  className,
}: RatingGaugeProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <Typography variant="caption">{label}</Typography>
        <Typography variant="caption" className="text-primary">
          {value ?? defaultValue}
        </Typography>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        showValueLabel={false}
      />
    </div>
  )
}

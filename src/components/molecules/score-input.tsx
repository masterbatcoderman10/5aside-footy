"use client"

import * as React from "react"
import { Counter } from "@/components/molecules/counter"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface ScoreInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  className?: string
}

export function ScoreInput({
  label,
  value,
  onChange,
  min = 0,
  max = 99,
  className,
}: ScoreInputProps) {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <Typography variant="caption" className="uppercase tracking-wider text-muted-foreground">
        {label}
      </Typography>
      <Counter
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        className="scale-125 origin-top" // Make it slightly larger for score input
      />
    </div>
  )
}

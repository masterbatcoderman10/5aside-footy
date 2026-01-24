"use client"

import * as React from "react"

import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

type ProgressBarProps = Omit<
  React.ComponentPropsWithoutRef<typeof Progress>,
  "value"
> & {
  value?: number
  max?: number
}

export function ProgressBar({
  value = 0,
  max = 100,
  className,
  ...props
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100
  const normalized = Math.min(
    100,
    Math.max(0, (value / safeMax) * 100)
  )

  return (
    <Progress
      value={normalized}
      className={cn("h-2 rounded-full", className)}
      {...props}
    />
  )
}

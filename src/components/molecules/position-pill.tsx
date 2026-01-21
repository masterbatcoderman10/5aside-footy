import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const positionPillVariants = cva(
  "inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      zone: {
        forward: "bg-primary/20 text-primary",
        midfield: "bg-accent/30 text-foreground",
        defense: "bg-secondary text-secondary-foreground",
        goal: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      zone: "midfield",
    },
  }
)

type PositionZone = "forward" | "midfield" | "defense" | "goal"

interface PositionPillProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof positionPillVariants> {
  position: string
}

function getZoneFromPosition(position: string): PositionZone {
  const lower = position.toLowerCase()
  if (lower.includes("fwd") || lower.includes("forward") || lower.includes("striker")) {
    return "forward"
  }
  if (lower.includes("mid") || lower.includes("wing")) {
    return "midfield"
  }
  if (lower.includes("def") || lower.includes("back")) {
    return "defense"
  }
  if (lower.includes("goal") || lower.includes("keeper") || lower.includes("gk")) {
    return "goal"
  }
  return "midfield"
}

function PositionPill({ position, zone, className, ...props }: PositionPillProps) {
  const resolvedZone = zone ?? getZoneFromPosition(position)

  return (
    <span
      className={cn(positionPillVariants({ zone: resolvedZone }), className)}
      {...props}
    >
      {position}
    </span>
  )
}

export { PositionPill, positionPillVariants, type PositionZone }

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { Badge } from "@/components/atoms/badge"
import { cn } from "@/lib/utils"

const positionPillVariants = cva("", {
  variants: {
    zone: {
      forward: "bg-primary/20 text-primary border-transparent",
      midfield: "bg-accent/30 text-foreground border-transparent",
      defense: "bg-secondary text-secondary-foreground border-transparent",
      goal: "bg-muted text-muted-foreground border-transparent",
    },
  },
  defaultVariants: {
    zone: "midfield",
  },
})

type PositionZone = "forward" | "midfield" | "defense" | "goal"

interface PositionPillProps
  extends Omit<React.ComponentProps<typeof Badge>, "children">,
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
    <Badge
      variant="secondary"
      size="sm"
      className={cn(positionPillVariants({ zone: resolvedZone }), className)}
      {...props}
    >
      {position}
    </Badge>
  )
}

export { PositionPill, positionPillVariants, type PositionZone }

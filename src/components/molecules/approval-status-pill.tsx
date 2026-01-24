import * as React from "react"
import { Badge } from "@/components/atoms/badge"
import { cn } from "@/lib/utils"

interface ApprovalStatusPillProps {
  approvedCount: number
  totalCount?: number
  className?: string
}

export function ApprovalStatusPill({
  approvedCount,
  totalCount = 2,
  className,
}: ApprovalStatusPillProps) {
  const isApproved = approvedCount >= totalCount
  const isPartial = approvedCount > 0 && approvedCount < totalCount

  let variant: "destructive" | "default" | "secondary" = "destructive"
  if (isApproved) variant = "default" // or success if Badge supports it, but standard shadcn is default/destructive/secondary/outline
  else if (isPartial) variant = "secondary"

  return (
    <Badge
      variant={variant}
      className={cn("font-mono tabular-nums", className)}
    >
      {approvedCount}/{totalCount}
    </Badge>
  )
}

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

  let variant: "error" | "success" | "warning" = "error"
  if (isApproved) variant = "success"
  else if (isPartial) variant = "warning"

  return (
    <Badge
      variant={variant}
      className={cn("font-mono tabular-nums", className)}
    >
      {approvedCount}/{totalCount}
    </Badge>
  )
}

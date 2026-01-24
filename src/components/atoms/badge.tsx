import * as React from "react"
import { Badge as ShadcnBadge, badgeVariants as shadcnBadgeVariants } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface BadgeProps extends React.ComponentProps<typeof ShadcnBadge> {
  size?: "sm" | "md" | "lg"
}

export function Badge({ className, size = "sm", ...props }: BadgeProps) {
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-0.5",
    lg: "text-sm px-3 py-1"
  }

  return (
    <ShadcnBadge
      className={cn(sizeClasses[size], className)}
      {...props}
    />
  )
}

export { shadcnBadgeVariants as badgeVariants }

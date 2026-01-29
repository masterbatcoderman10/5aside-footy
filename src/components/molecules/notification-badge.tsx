import * as React from "react"
import { Bell } from "lucide-react"

import { Badge } from "@/components/atoms/badge"
import { Icon } from "@/components/atoms/icon"
import { cn } from "@/lib/utils"

interface NotificationBadgeProps {
  count?: number
  size?: "sm" | "md" | "lg"
  className?: string
}

const iconSizes = {
  sm: "sm",
  md: "md",
  lg: "lg",
} as const

export function NotificationBadge({
  count = 0,
  size = "md",
  className,
}: NotificationBadgeProps) {
  const shouldShowCount = count > 0
  const displayCount = count > 99 ? "99+" : String(count)

  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <Icon icon={Bell} size={iconSizes[size]} aria-label="Notifications" />
      {shouldShowCount && (
        <Badge
          variant="destructive"
          className="absolute -right-2 -top-2 min-w-[1.25rem] justify-center rounded-full px-1 text-[0.65rem]"
        >
          {displayCount}
        </Badge>
      )}
    </div>
  )
}

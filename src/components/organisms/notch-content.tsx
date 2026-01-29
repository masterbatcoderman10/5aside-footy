import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/atoms/badge"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"

export type NotchContentProps = {
  title: string
  subtitle?: string
  detail?: string
  badgeLabel?: string
  badgeVariant?: "default" | "secondary" | "destructive" | "outline"
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function NotchContent({
  title,
  subtitle,
  detail,
  badgeLabel,
  badgeVariant = "default",
  actionLabel,
  onAction,
  className,
}: NotchContentProps) {
  return (
    <div className={cn("flex flex-col gap-3 text-left", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <Typography variant="h3" className="text-foreground">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="caption" className="text-muted-foreground">
              {subtitle}
            </Typography>
          )}
        </div>
        {badgeLabel && <Badge variant={badgeVariant}>{badgeLabel}</Badge>}
      </div>

      {detail && (
        <Typography variant="body" className="text-sm text-foreground/80">
          {detail}
        </Typography>
      )}

      {actionLabel && (
        <Button size="sm" onClick={onAction} className="self-start">
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

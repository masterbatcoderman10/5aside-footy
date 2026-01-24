import * as React from "react"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  subtitle?: string
  action?: React.ReactNode
  className?: string
}

export function SectionHeader({
  title,
  subtitle,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-start justify-between py-4", className)}>
      <div className="flex flex-col gap-1">
        <Typography variant="h3" className="text-foreground">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="caption" className="text-muted-foreground">
            {subtitle}
          </Typography>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}

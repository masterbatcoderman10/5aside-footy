import * as React from "react"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface SettingsRowProps {
  label: string
  value?: string
  action?: React.ReactNode
  onClick?: () => void
  className?: string
  disabled?: boolean
}

export function SettingsRow({
  label,
  value,
  action,
  onClick,
  className,
  disabled = false,
}: SettingsRowProps) {
  const Component = onClick ? "button" : "div"

  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex items-center justify-between py-4",
        "border-b border-border last:border-b-0",
        "transition-colors",
        onClick && !disabled && "hover:bg-accent",
        onClick && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      aria-disabled={disabled}
    >
      <Typography variant="body" className="text-foreground">
        {label}
      </Typography>
      <div className="flex items-center gap-3">
        {value && (
          <Typography variant="caption" className="text-muted-foreground">
            {value}
          </Typography>
        )}
        {action}
      </div>
    </Component>
  )
}

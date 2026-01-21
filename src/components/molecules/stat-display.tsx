import * as React from "react"
import { type LucideIcon } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"

import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

const statDisplayVariants = cva("flex items-center gap-1.5", {
  variants: {
    size: {
      sm: "",
      md: "",
      lg: "",
    },
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col",
    },
  },
  defaultVariants: {
    size: "md",
    orientation: "horizontal",
  },
})

interface StatDisplayProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statDisplayVariants> {
  icon: LucideIcon
  value: number | string
  label?: string
  showLabel?: boolean
}

function StatDisplay({
  icon,
  value,
  label,
  showLabel = false,
  size = "md",
  orientation = "horizontal",
  className,
  ...props
}: StatDisplayProps) {
  const iconSize = size === "sm" ? "xs" : size === "lg" ? "md" : "sm"
  const valueVariant = size === "sm" ? "micro" : size === "lg" ? "h2" : "caption"

  return (
    <div
      className={cn(statDisplayVariants({ size, orientation }), className)}
      {...props}
    >
      <Icon icon={icon} size={iconSize} className="text-primary" />
      <div className="flex items-baseline gap-1">
        <Typography variant={valueVariant} className="font-bold tabular-nums">
          {value}
        </Typography>
        {showLabel && label && (
          <Typography variant="micro" className="text-muted-foreground">
            {label}
          </Typography>
        )}
      </div>
    </div>
  )
}

export { StatDisplay, statDisplayVariants }

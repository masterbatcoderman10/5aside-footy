import * as React from "react"
import { type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface IconProps extends React.ComponentProps<"svg"> {
  icon: LucideIcon
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizeMap = {
  xs: "h-3 w-3",
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
  xl: "h-8 w-8",
}

export function Icon({
  icon: IconComponent,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: IconProps) {
  return (
    <IconComponent
      className={cn(sizeMap[size], "stroke-[2px]", className)}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      {...props}
    />
  )
}

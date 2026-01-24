import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface IconProps {
  icon: LucideIcon
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizeMap = {
  xs: "h-3 w-3",   // 12px
  sm: "h-4 w-4",   // 16px
  md: "h-5 w-5",   // 20px
  lg: "h-6 w-6",   // 24px
  xl: "h-8 w-8",   // 32px
}

export function Icon({ icon: IconComponent, size = "md", className }: IconProps) {
  return (
    <IconComponent 
      className={cn(sizeMap[size], className)} 
    />
  )
}

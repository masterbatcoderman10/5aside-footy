import * as React from "react"

import { cn } from "@/lib/utils"

type ResponsiveOnlyProps = {
  children: React.ReactNode
  className?: string
}

export function DesktopOnly({ children, className }: ResponsiveOnlyProps) {
  return <div className={cn("hidden md:block", className)}>{children}</div>
}

export function MobileOnly({ children, className }: ResponsiveOnlyProps) {
  return <div className={cn("block md:hidden", className)}>{children}</div>
}

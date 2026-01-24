"use client"

import * as React from "react"

import { Switch as SwitchRoot } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

type SwitchSize = "sm" | "md" | "lg"

const thumbSizes: Record<SwitchSize, string> = {
  sm: "0.75rem",
  md: "1rem",
  lg: "1.25rem",
}

type SwitchProps = React.ComponentPropsWithoutRef<typeof SwitchRoot> & {
  size?: SwitchSize
}

export function Switch({ size = "md", className, style, ...props }: SwitchProps) {
  const mergedStyle = {
    "--switch-thumb-size": thumbSizes[size],
    ...style,
  } as React.CSSProperties

  return (
    <SwitchRoot
      className={cn(
        "h-[calc(var(--switch-thumb-size)+2px)] w-[calc(var(--switch-thumb-size)*2)]",
        "[&_[data-slot=switch-thumb]]:size-[var(--switch-thumb-size)]",
        className
      )}
      style={mergedStyle}
      {...props}
    />
  )
}

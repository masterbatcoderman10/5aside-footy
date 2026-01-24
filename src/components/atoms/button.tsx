import * as React from "react"

import {
  Button as ShadcnButton,
  buttonVariants as shadcnButtonVariants,
} from "@/components/ui/button"
import { cn } from "@/lib/utils"

// Map atom sizes to shadcn sizes or custom classes
const sizeMap = {
  sm: "sm", // 32px
  md: "lg", // 40px (shadcn lg is 40px)
  icon: "icon",
} as const

export interface ButtonProps
  extends Omit<React.ComponentProps<typeof ShadcnButton>, "size"> {
  size?: "sm" | "md" | "lg" | "icon"
  isLoading?: boolean
}

export function Button(props: ButtonProps) {
  const {
    className,
    size = "md",
    isLoading = false,
    disabled,
    asChild,
    children,
    ...restProps
  } = props
  // Handle 'lg' size manually for 48px height
  const shadcnSize = size === "lg" ? undefined : sizeMap[size]
  const isLarge = size === "lg"
  
  return (
    <ShadcnButton
      className={cn(
        isLarge && "h-12 px-8 text-base",
        isLoading && "cursor-wait",
        className
      )}
      size={shadcnSize}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      asChild={asChild}
      {...restProps}
    >
      {isLoading && !asChild ? (
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-b-transparent"
          />
          <span className="text-xs">Loading</span>
        </span>
      ) : (
        children
      )}
    </ShadcnButton>
  )
}

export { shadcnButtonVariants as buttonVariants }

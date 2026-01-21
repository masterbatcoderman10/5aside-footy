import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const skeletonVariants = cva(
  "animate-pulse bg-gradient-to-r from-secondary via-muted to-secondary bg-[length:200%_100%]",
  {
    variants: {
      variant: {
        rectangle: "rounded-md",
        circle: "rounded-full",
        text: "rounded h-4 w-full",
      },
    },
    defaultVariants: {
      variant: "rectangle",
    },
  }
)

type SkeletonProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof skeletonVariants> & {
    width?: string | number
    height?: string | number
  }

function Skeleton({
  className,
  variant,
  width,
  height,
  style,
  ...props
}: SkeletonProps) {
  const dimensionStyles: React.CSSProperties = {
    ...style,
    width: width,
    height: height,
  }

  return (
    <div
      className={cn(skeletonVariants({ variant }), className)}
      style={dimensionStyles}
      aria-hidden="true"
      {...props}
    />
  )
}

export { Skeleton, skeletonVariants }

import * as React from "react"
import { Skeleton as ShadcnSkeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<typeof ShadcnSkeleton>) {
  return (
    <ShadcnSkeleton
      className={cn(
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }

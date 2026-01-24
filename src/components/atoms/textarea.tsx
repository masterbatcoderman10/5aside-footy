import * as React from "react"
import { Textarea as ShadcnTextarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface TextareaProps extends React.ComponentProps<typeof ShadcnTextarea> {
  error?: boolean
}

export function Textarea({ className, error, ...props }: TextareaProps) {
  return (
    <ShadcnTextarea
      className={cn(
        error && "border-destructive focus-visible:ring-destructive/20",
        className
      )}
      aria-invalid={error}
      {...props}
    />
  )
}

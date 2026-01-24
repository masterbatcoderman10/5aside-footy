import * as React from "react"
import { 
  Card as ShadcnCard, 
  CardHeader, 
  CardFooter, 
  CardTitle, 
  CardDescription, 
  CardContent 
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

function Card({ className, ...props }: React.ComponentProps<typeof ShadcnCard>) {
  return (
    <ShadcnCard
      className={cn(
        // Default app styles
        "rounded-2xl shadow-md",
        className
      )}
      {...props}
    />
  )
}

export { 
  Card, 
  CardHeader, 
  CardFooter, 
  CardTitle, 
  CardDescription, 
  CardContent 
}

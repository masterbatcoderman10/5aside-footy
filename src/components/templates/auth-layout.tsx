import * as React from "react"
import { cn } from "@/lib/utils"
import { Typography } from "@/components/atoms/typography"
import { Icon } from "@/components/atoms/icon"
import { Trophy } from "@/components/atoms/icons"

interface AuthLayoutProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  className?: string
}

export function AuthLayout({
  children,
  title = "5Aside Footy",
  subtitle = "Track stats, rate players, vote for MOTM",
  className,
}: AuthLayoutProps) {
  return (
    <div className={cn("flex min-h-screen flex-col items-center justify-center bg-background p-4", className)}>
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted p-4">
            <Icon icon={Trophy} size="xl" className="text-primary" />
          </div>
          <Typography variant="h1" className="text-foreground">
            {title}
          </Typography>
          <Typography variant="body" className="mt-2 text-muted-foreground">
            {subtitle}
          </Typography>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          {children}
        </div>
        
        <div className="text-center">
          <Typography variant="micro" className="text-muted-foreground">
            &copy; 5Aside Footy. All rights reserved.
          </Typography>
        </div>
      </div>
    </div>
  )
}

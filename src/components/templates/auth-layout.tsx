import * as React from "react"
import { cn } from "@/lib/utils"
import { Typography } from "@/components/atoms/typography"
import { Icon } from "@/components/atoms/icon"
import { Trophy } from "lucide-react"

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
    <div className={cn("flex min-h-screen flex-col items-center justify-center bg-teal-50 p-4", className)}>
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 p-4">
            <Icon icon={Trophy} size="xl" className="text-teal-600" />
          </div>
          <Typography variant="h1" className="text-teal-950">
            {title}
          </Typography>
          <Typography variant="body" className="mt-2 text-teal-600/80">
            {subtitle}
          </Typography>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-teal-900/5">
          {children}
        </div>
        
        <div className="text-center">
             <Typography variant="micro" className="text-teal-600/60">
                &copy; {new Date().getFullYear()} 5Aside Footy. All rights reserved.
             </Typography>
        </div>
      </div>
    </div>
  )
}

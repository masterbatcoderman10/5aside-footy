import * as React from "react"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Badge } from "@/components/atoms/badge"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface UserBadgeProps {
  name: string
  src?: string | null
  role?: string
  size?: "sm" | "md" | "lg"
  className?: string
}

export function UserBadge({
  name,
  src,
  role,
  size = "md",
  className,
}: UserBadgeProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <AvatarImage src={src ?? undefined} name={name} size={size} />
      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <Typography variant={size === "sm" ? "micro" : "body"} className="font-medium">
            {name}
          </Typography>
          {role && (
            <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-4">
              {role}
            </Badge>
          )}
        </div>
      </div>
    </div>
  )
}

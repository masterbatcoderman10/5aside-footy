"use client"

import * as React from "react"

import { AvatarImage } from "@/components/atoms/avatar-image"
import { Badge } from "@/components/atoms/badge"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"
import type { UserRole } from "@/types/roles"

interface PlayerListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  playerName: string
  nickname?: string | null
  jerseyNumber?: number | null
  avatarSrc?: string | null
  isClaimed: boolean
  isArchived?: boolean
  playerRole?: UserRole | null
  actions?: React.ReactNode
}

function PlayerListItem({
  playerName,
  nickname,
  jerseyNumber,
  avatarSrc,
  isClaimed,
  isArchived = false,
  playerRole,
  actions,
  className,
  ...props
}: PlayerListItemProps) {
  const roleLabel = playerRole === "super_admin" ? "Super Admin" : playerRole === "admin" ? "Admin" : null

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/50 p-4 transition-colors duration-150 hover:bg-muted md:flex-row md:items-center md:gap-4",
        className
      )}
      {...props}
    >
      {/* Left: Avatar + Name */}
      <div className="flex min-w-0 items-center gap-3 md:flex-1">
        <AvatarImage src={avatarSrc ?? undefined} name={playerName} size="sm" />
        <div className="min-w-0">
          <Typography
            variant="body"
            className={cn("font-medium truncate", isArchived && "text-muted-foreground")}
          >
            {playerName}
          </Typography>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Typography variant="micro" className="text-muted-foreground">
              {nickname ? nickname : "No nickname"}
            </Typography>
            {jerseyNumber ? (
              <Badge variant="secondary" size="sm">
                #{jerseyNumber}
              </Badge>
            ) : (
              <Badge variant="outline" size="sm">
                No jersey
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Middle: Status badges */}
      <div className="flex flex-wrap items-center gap-2 md:justify-center">
        <Badge variant={isClaimed ? "default" : "outline"} size="sm">
          {isClaimed ? "Claimed" : "Unclaimed"}
        </Badge>
        {roleLabel && (
          <Badge variant="secondary" size="sm">
            {roleLabel}
          </Badge>
        )}
        {isArchived && (
          <Badge variant="destructive" size="sm">
            Archived
          </Badge>
        )}
      </div>

      {/* Right: Actions - full width with top border on mobile, inline on desktop */}
      {actions ? (
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/50 md:pt-0 md:border-t-0 md:shrink-0">
          {actions}
        </div>
      ) : null}
    </div>
  )
}

export { PlayerListItem }

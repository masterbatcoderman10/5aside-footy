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
        "flex flex-col gap-4 rounded-xl border border-border bg-card p-4 md:flex-row md:items-center md:justify-between",
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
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

      <div className="flex flex-wrap items-center gap-2">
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

      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  )
}

export { PlayerListItem }

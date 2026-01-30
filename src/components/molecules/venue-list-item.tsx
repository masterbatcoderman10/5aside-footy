"use client"

import * as React from "react"

import { Badge } from "@/components/atoms/badge"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Switch } from "@/components/atoms/switch"
import { Typography } from "@/components/atoms/typography"
import { Pencil } from "@/components/atoms/icons"
import { cn } from "@/lib/utils"

interface VenueListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string
  location?: string | null
  isActive: boolean
  onEdit?: () => void
  onToggleActive?: (nextActive: boolean) => void
  isMutating?: boolean
}

export function VenueListItem({
  name,
  location,
  isActive,
  onEdit,
  onToggleActive,
  isMutating = false,
  className,
  ...props
}: VenueListItemProps) {
  const toggleId = React.useId()
  const locationLabel = location?.trim() ? location : "No location provided"

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/50 p-4 transition-colors duration-150 hover:bg-muted md:flex-row md:items-center md:gap-4",
        className
      )}
      {...props}
    >
      {/* Left: Venue info */}
      <div className="min-w-0 md:flex-1">
        <Typography variant="body" className="font-medium text-foreground truncate">
          {name}
        </Typography>
        <Typography variant="micro" className="text-muted-foreground truncate">
          {locationLabel}
        </Typography>
      </div>

      {/* Middle: Status badge */}
      <div className="flex items-center md:justify-center">
        <Badge variant={isActive ? "default" : "outline"} size="sm">
          {isActive ? "Active" : "Inactive"}
        </Badge>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center justify-between gap-3 pt-3 border-t border-border/50 md:pt-0 md:border-t-0 md:justify-end md:shrink-0">
        <div className="flex items-center gap-2">
          <Switch
            checked={isActive}
            onCheckedChange={(next) => onToggleActive?.(next)}
            disabled={isMutating}
            aria-labelledby={toggleId}
          />
          <Typography id={toggleId} variant="micro" className="text-muted-foreground hidden sm:inline">
            {isActive ? "Active" : "Inactive"}
          </Typography>
        </div>
        {onEdit && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1"
            onClick={onEdit}
            disabled={isMutating}
          >
            <Icon icon={Pencil} size="sm" />
            Edit
          </Button>
        )}
      </div>
    </div>
  )
}

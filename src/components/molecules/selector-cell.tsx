"use client"

import * as React from "react"

import { AvatarImage } from "@/components/atoms/avatar-image"
import { Badge } from "@/components/atoms/badge"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface SelectorCellProps {
  player: {
    id: string
    name: string
    avatarUrl?: string
  }
  position?: {
    x: number
    y: number
  }
  goalCount?: number
  assistCount?: number
  stats?: {
    goals: number
    assists: number
  }
  isSelected?: boolean
  selected?: boolean
  isHidden?: boolean
  hidden?: boolean
  isDisabled?: boolean
  disabled?: boolean
  onSelect?: () => void
  className?: string
}

function SelectorCell({
  player,
  position,
  goalCount,
  assistCount,
  stats,
  isSelected,
  selected,
  isHidden,
  hidden,
  isDisabled,
  disabled,
  onSelect,
  className,
}: SelectorCellProps) {
  const resolvedSelected = isSelected ?? selected ?? false
  const resolvedHidden = isHidden ?? hidden ?? false
  const resolvedDisabled = isDisabled ?? disabled ?? false
  const goals = stats?.goals ?? goalCount ?? 0
  const assists = stats?.assists ?? assistCount ?? 0

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={(event) => {
        event.stopPropagation()
        if (!resolvedDisabled) onSelect?.()
      }}
      disabled={resolvedDisabled}
      aria-pressed={resolvedSelected || undefined}
      aria-label={`${player.name}, ${goals} goals, ${assists} assists`}
      className={cn(
        "h-auto w-auto p-0",
        "flex flex-col items-center gap-1",
        "transition-transform transition-opacity duration-200",
        position && "absolute -translate-x-1/2 -translate-y-1/2",
        resolvedSelected && "opacity-100 scale-[1.2]",
        resolvedHidden && "opacity-20 scale-75",
        resolvedDisabled && "opacity-50",
        !resolvedHidden && !resolvedSelected && "opacity-100",
        className
      )}
      style={
        position
          ? {
              left: `${position.x}%`,
              top: `${position.y}%`,
            }
          : undefined
      }
    >
      <div
        className={cn(
          "rounded-full p-0.5 transition-all duration-200",
          resolvedSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
        )}
      >
        <AvatarImage
          src={player.avatarUrl}
          name={player.name}
          size={resolvedHidden ? "sm" : "md"}
        />
      </div>
      {!resolvedHidden && (
        <>
          <Typography variant="micro" className="font-medium text-foreground">
            {player.name}
          </Typography>
          <div className="flex items-center gap-1">
            {goals > 0 && (
              <Badge variant="default" size="sm">
                {goals}G
              </Badge>
            )}
            {assists > 0 && (
              <Badge variant="outline" size="sm">
                {assists}A
              </Badge>
            )}
          </div>
        </>
      )}
    </Button>
  )
}

export { SelectorCell }

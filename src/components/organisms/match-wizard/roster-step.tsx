"use client"

import { Users } from "lucide-react"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { PlayerSelectGrid } from "@/components/organisms/player-select-grid"
import { usePlayers } from "@/hooks/use-players"
import { cn } from "@/lib/utils"

interface RosterStepProps {
  teamAssignments: Record<string, "home" | "away">
  onCyclePlayer: (playerId: string) => void
  onSelectAll: (playerIds: string[]) => void
  onClearAll: () => void
}

export function RosterStep({
  teamAssignments,
  onCyclePlayer,
  onSelectAll,
  onClearAll,
}: RosterStepProps) {
  const { players, isLoading } = usePlayers({ includeArchived: false })

  // Empty state when no players available
  if (!isLoading && players.length === 0) {
    return (
      <div
        className={cn(
          "flex h-full flex-col items-center justify-center p-8 text-center"
        )}
      >
        <div className="mb-4 rounded-full bg-muted p-4">
          <Icon icon={Users} size="xl" className="text-muted-foreground" />
        </div>
        <Typography variant="h3" className="mb-2">
          No players available
        </Typography>
        <Typography variant="body" className="text-muted-foreground">
          Add players to the roster first
        </Typography>
      </div>
    )
  }

  return (
    <div className="h-full">
      <PlayerSelectGrid
        players={players}
        teamAssignments={teamAssignments}
        onCyclePlayer={onCyclePlayer}
        onSelectAll={() => onSelectAll(players.map((p) => p.id))}
        onClearAll={onClearAll}
        isLoading={isLoading}
      />
    </div>
  )
}

export type { RosterStepProps }

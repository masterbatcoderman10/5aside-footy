import * as React from "react"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { PlayerSelectCard } from "@/components/molecules/player-select-card"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

interface Player {
  id: string
  name: string
  nickname: string | null
  jerseyNumber: number | null
  profilePicture: string | null
}

type TeamAssignment = "home" | "away"

interface PlayerSelectGridProps {
  players: Player[]
  teamAssignments: Record<string, TeamAssignment>
  onCyclePlayer: (playerId: string) => void
  onSelectAll: () => void
  onClearAll: () => void
  isLoading?: boolean
  className?: string
}

function PlayerCardSkeleton() {
  return (
    <div className="relative flex flex-col items-center justify-center p-3 rounded-xl border border-muted bg-card">
      {/* Jersey number badge placeholder */}
      <div className="absolute top-2 right-2">
        <Skeleton className="h-5 w-8 rounded-full" />
      </div>
      
      {/* Avatar placeholder */}
      <Skeleton className="h-10 w-10 rounded-full mb-2" />
      
      {/* Name placeholder */}
      <Skeleton className="h-4 w-20" />
    </div>
  )
}

export function PlayerSelectGrid({
  players,
  teamAssignments,
  onCyclePlayer,
  onSelectAll,
  onClearAll,
  isLoading = false,
  className,
}: PlayerSelectGridProps) {
  // Sort players alphabetically by name
  const sortedPlayers = React.useMemo(() => {
    return [...players].sort((a, b) => a.name.localeCompare(b.name))
  }, [players])

  const teamValues = Object.values(teamAssignments)
  const homeCount = teamValues.filter((team) => team === "home").length
  const awayCount = teamValues.filter((team) => team === "away").length
  const assignedCount = homeCount + awayCount
  const notPlayingCount = Math.max(0, players.length - assignedCount)

  // Determine button states
  const allSelected = players.length > 0 && assignedCount === players.length
  const noneSelected = assignedCount === 0

  return (
    <div className={cn("space-y-4", className)}>
      {/* Header Row */}
      <div className="flex flex-col gap-2">
        {/* Title with selected count */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Typography variant="h3">Squad Allocation</Typography>
            <Typography variant="body" className="text-muted-foreground">
              ({assignedCount} selected)
            </Typography>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onSelectAll}
              disabled={allSelected || isLoading}
            >
              Select All
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              disabled={noneSelected || isLoading}
            >
              Clear
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Typography variant="caption" className="text-muted-foreground">
            Tap to assign:{" "}
            <span className="text-primary font-semibold">Home</span> /{" "}
            <span className="text-bronze-500 font-semibold">Away</span>. Tap
            again to clear.
          </Typography>
          <Typography variant="caption" className="text-muted-foreground">
            Home {homeCount} · Away {awayCount} · Not Playing {notPlayingCount}
          </Typography>
        </div>
      </div>

      {/* Player Grid */}
      {isLoading ? (
        // Loading state with skeleton cards
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, index) => (
            <PlayerCardSkeleton key={index} />
          ))}
        </div>
      ) : sortedPlayers.length === 0 ? (
        // Empty state
        <div className="flex items-center justify-center py-12 border border-dashed border-muted rounded-xl">
          <Typography variant="caption" className="text-muted-foreground">
            No players in roster
          </Typography>
        </div>
      ) : (
        // Player grid
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {sortedPlayers.map((player) => (
            <PlayerSelectCard
              key={player.id}
              player={player}
              team={teamAssignments[player.id] ?? null}
              onToggle={() => onCyclePlayer(player.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

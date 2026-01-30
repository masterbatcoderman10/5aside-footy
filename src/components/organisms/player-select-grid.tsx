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

interface PlayerSelectGridProps {
  players: Player[]
  selectedPlayerIds: string[]
  onTogglePlayer: (playerId: string) => void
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
  selectedPlayerIds,
  onTogglePlayer,
  onSelectAll,
  onClearAll,
  isLoading = false,
  className,
}: PlayerSelectGridProps) {
  // Sort players alphabetically by name
  const sortedPlayers = React.useMemo(() => {
    return [...players].sort((a, b) => a.name.localeCompare(b.name))
  }, [players])

  // Determine button states
  const allSelected = players.length > 0 && selectedPlayerIds.length === players.length
  const noneSelected = selectedPlayerIds.length === 0

  return (
    <div className={cn("space-y-4", className)}>
      {/* Header Row */}
      <div className="flex justify-between items-center">
        {/* Title with selected count */}
        <div className="flex items-center gap-2">
          <Typography variant="h3">Roster</Typography>
          <Typography variant="body" className="text-muted-foreground">
            ({selectedPlayerIds.length} selected)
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
              isSelected={selectedPlayerIds.includes(player.id)}
              onToggle={() => onTogglePlayer(player.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

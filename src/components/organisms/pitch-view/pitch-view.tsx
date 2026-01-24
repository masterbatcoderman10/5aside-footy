"use client"

import * as React from "react"
import { SelectorCell } from "@/components/molecules/selector-cell"
import {
  parsePosition,
  ZONE_X,
  ZONE_Y,
  calculatePlayerPositions,
} from "@/lib/pitch-utils"
import type { PlayerWithPosition, MatchStats } from "@/types/voting"
import { cn } from "@/lib/utils"
import { PitchBackground } from "./pitch-background"
import { HeatmapZone } from "./heatmap-zone"

interface PitchViewProps {
  /** All players with their positions */
  players: PlayerWithPosition[]
  /** Match stats per player (goals, assists) */
  matchStats: Record<string, MatchStats>
  /** Currently selected player ID (null = no selection) */
  selectedPlayerId: string | null
  /** Callback when player is selected/deselected */
  onSelectPlayer: (playerId: string | null) => void
  /** Players that cannot be selected (e.g., self for MOTM) */
  disabledPlayerIds?: string[]
  /** Additional class names */
  className?: string
}

interface PositionedPlayer {
  player: PlayerWithPosition
  x: number
  y: number
}

/**
 * Group players by their primary zone (first position).
 */
function groupPlayersByZone(
  players: PlayerWithPosition[]
): Map<string, PlayerWithPosition[]> {
  const groups = new Map<string, PlayerWithPosition[]>()

  for (const player of players) {
    const primary = player.positions[0]
    if (!primary) continue

    const { horizontal, vertical } = parsePosition(primary)
    const key = `${horizontal}-${vertical}`

    if (!groups.has(key)) {
      groups.set(key, [])
    }
    groups.get(key)!.push(player)
  }

  return groups
}

/**
 * Calculate all player positions on the pitch.
 */
function calculateAllPositions(
  players: PlayerWithPosition[]
): PositionedPlayer[] {
  const groups = groupPlayersByZone(players)
  const positioned: PositionedPlayer[] = []

  for (const [zoneKey, zonePlayers] of groups) {
    const [horizontal, vertical] = zoneKey.split("-") as [string, string]
    const centerX = ZONE_X[horizontal as keyof typeof ZONE_X]
    const centerY = ZONE_Y[vertical as keyof typeof ZONE_Y]

    const positions = calculatePlayerPositions(
      zonePlayers.length,
      centerX,
      centerY
    )

    zonePlayers.forEach((player, index) => {
      const pos = positions[index]
      if (pos) {
        positioned.push({
          player,
          x: pos.x,
          y: pos.y,
        })
      }
    })
  }

  return positioned
}

/**
 * PitchView organism for MOTM (Man of the Match) voting.
 *
 * Displays players on an interactive football pitch based on their
 * reported positions. Supports:
 * - Focus Mode with heatmap showing secondary positions
 * - Multi-player zones with overflow handling
 * - Self-vote prevention via disabledPlayerIds
 * - Keyboard navigation (Tab, Escape)
 */
function PitchView({
  players,
  matchStats,
  selectedPlayerId,
  onSelectPlayer,
  disabledPlayerIds = [],
  className,
}: PitchViewProps) {
  const focusMode = selectedPlayerId !== null
  const selectedPlayer = players.find((p) => p.id === selectedPlayerId)
  const heatmapZones = selectedPlayer?.positions.slice(1) ?? []

  // Calculate all player positions
  const positionedPlayers = React.useMemo(
    () => calculateAllPositions(players),
    [players]
  )

  // Handle clicking on empty pitch area to exit focus mode
  const handlePitchClick = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Only deselect if clicking the pitch background itself
      if (e.target === e.currentTarget && focusMode) {
        onSelectPlayer(null)
      }
    },
    [focusMode, onSelectPlayer]
  )

  // Handle Escape key to exit focus mode
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusMode) {
        onSelectPlayer(null)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [focusMode, onSelectPlayer])

  return (
    <div
      className={cn(
        "relative aspect-[2/3] w-full bg-muted/30 rounded-lg overflow-hidden",
        className
      )}
      onClick={handlePitchClick}
      role="group"
      aria-label="Player positions on pitch"
    >
      {/* SVG Pitch Background */}
      <PitchBackground />

      {/* Heatmap zones (only in focus mode) */}
      {focusMode &&
        heatmapZones.map((zone) => <HeatmapZone key={zone} position={zone} />)}

      {/* Player cells */}
      {positionedPlayers.map(({ player, x, y }) => (
        <SelectorCell
          key={player.id}
          player={{
            id: player.id,
            name: player.name,
            avatarUrl: player.avatarUrl,
          }}
          stats={matchStats[player.id] ?? { goals: 0, assists: 0 }}
          position={{ x, y }}
          selected={player.id === selectedPlayerId}
          hidden={focusMode && player.id !== selectedPlayerId}
          disabled={disabledPlayerIds.includes(player.id)}
          onSelect={() =>
            onSelectPlayer(player.id === selectedPlayerId ? null : player.id)
          }
        />
      ))}
    </div>
  )
}

export { PitchView }
export type { PitchViewProps }

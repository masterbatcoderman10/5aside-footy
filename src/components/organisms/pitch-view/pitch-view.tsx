"use client"

import * as React from "react"
import { SelectorCell } from "@/components/molecules/selector-cell"
import { Button } from "@/components/atoms/button"
import {
  parsePosition,
  ZONE_X,
  ZONE_Y,
  calculatePlayerPositions,
  PITCH_OVERLAY_INSET_PCT,
} from "@/lib/pitch-utils"
import type { PlayerWithPosition, MatchStats } from "@/types/voting"
import { cn } from "@/lib/utils"
import { PitchBackground } from "@/components/molecules/pitch-background"
import { HeatmapZone } from "@/components/molecules/heatmap-zone"

const ZONE_GRID_ROWS: Array<Array<string | null>> = [
  ["Left Forward", "Center Forward", "Right Forward"],
  ["Left Mid", "Center Mid", "Right Mid"],
  ["Left Defense", "Center Defense", "Right Defense"],
  [null, "Goalie", null],
]

function getZoneLabel(position: string): string {
  const labelMap: Record<string, string> = {
    "Left Forward": "LF",
    "Center Forward": "CF",
    "Right Forward": "RF",
    "Left Mid": "LM",
    "Center Mid": "CM",
    "Right Mid": "RM",
    "Left Defense": "LD",
    "Center Defense": "CD",
    "Right Defense": "RD",
    "Goalie": "GK",
  }
  return labelMap[position] ?? position.slice(0, 2).toUpperCase()
}

function ZoneGridButton({
  position,
  selected,
  onToggle,
}: {
  position: string
  selected: boolean
  onToggle: (position: string) => void
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={(event) => {
        event.stopPropagation()
        onToggle(position)
      }}
      className={cn(
        "mx-auto my-auto flex h-[78%] w-[78%] items-center justify-center rounded-xl transition-colors duration-200 ease-out p-0",
        "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "touch-action-manipulation select-none",
        !selected &&
          "bg-muted/30 border-2 border-dashed border-muted-foreground/30 hover:bg-muted/40 hover:border-muted-foreground/50",
        selected &&
          "bg-primary/40 border-2 border-solid border-primary ring-2 ring-primary/30"
      )}
      aria-pressed={selected}
      aria-label={`${position} position${selected ? ", selected" : ""}`}
    >
      <span
        className={cn(
          "text-xs font-semibold tracking-wide transition-colors duration-200",
          selected ? "text-primary-foreground" : "text-muted-foreground/70"
        )}
      >
        {getZoneLabel(position)}
      </span>
    </Button>
  )
}

/** Base props shared by both modes */
interface PitchViewBaseProps {
  /** Display mode: player-selection for MOTM voting, zone-selection for position picking */
  mode?: "player-selection" | "zone-selection"
  /** Additional class names */
  className?: string
}

/** Props for player-selection mode */
interface PlayerSelectionModeProps extends PitchViewBaseProps {
  mode?: "player-selection"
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
  /** Selected zone positions - not used in player-selection mode */
  selectedZones?: never
  /** Zone toggle callback - not used in player-selection mode */
  onZoneToggle?: never
}

/** Props for zone-selection mode */
interface ZoneSelectionModeProps extends PitchViewBaseProps {
  mode: "zone-selection"
  /** Selected zone positions */
  selectedZones: string[]
  /** Callback when a zone is toggled */
  onZoneToggle: (position: string) => void
  /** Players - not used in zone-selection mode */
  players?: never
  /** Match stats - not used in zone-selection mode */
  matchStats?: never
  /** Selected player - not used in zone-selection mode */
  selectedPlayerId?: never
  /** Select player callback - not used in zone-selection mode */
  onSelectPlayer?: never
  /** Disabled players - not used in zone-selection mode */
  disabledPlayerIds?: never
}

type PitchViewProps = PlayerSelectionModeProps | ZoneSelectionModeProps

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
 * PitchView organism for MOTM (Man of the Match) voting and position selection.
 *
 * Displays players on an interactive football pitch based on their
 * reported positions. Supports two modes:
 *
 * player-selection (default):
 * - Focus Mode with heatmap showing secondary positions
 * - Multi-player zones with overflow handling
 * - Self-vote prevention via disabledPlayerIds
 * - Keyboard navigation (Tab, Escape)
 *
 * zone-selection:
 * - Shows all 10 pitch zones as selectable areas
 * - Tap to toggle zone selection
 * - Used in Stats Wizard for position reporting
 */
function PitchView(props: PitchViewProps) {
  const { mode = "player-selection", className } = props
  const isZoneSelectionMode = mode === "zone-selection"

  // Zone selection mode props - extract with type safety
  const zoneProps = isZoneSelectionMode ? props : null
  const selectedZones = React.useMemo(
    () => zoneProps?.selectedZones ?? [],
    [zoneProps?.selectedZones]
  )
  const onZoneToggle = zoneProps?.onZoneToggle

  // Player selection mode props - extract with type safety and memoize
  const playerProps = !isZoneSelectionMode ? props : null
  const players = React.useMemo(
    () => playerProps?.players ?? [],
    [playerProps?.players]
  )
  const matchStats = React.useMemo(
    () => playerProps?.matchStats ?? {},
    [playerProps?.matchStats]
  )
  const selectedPlayerId = playerProps?.selectedPlayerId ?? null
  const onSelectPlayer = playerProps?.onSelectPlayer
  const disabledPlayerIds = React.useMemo(
    () => playerProps?.disabledPlayerIds ?? [],
    [playerProps?.disabledPlayerIds]
  )

  const focusMode = !isZoneSelectionMode && selectedPlayerId !== null
  const selectedPlayer = players.find((p) => p.id === selectedPlayerId)
  const heatmapZones = selectedPlayer?.positions.slice(1) ?? []

  // Calculate all player positions (only needed for player-selection mode)
  const positionedPlayers = React.useMemo(
    () => calculateAllPositions(players),
    [players]
  )

  // Handle clicking on empty pitch area to exit focus mode
  const handlePitchClick = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Only deselect if clicking the pitch background itself
      if (e.target === e.currentTarget && focusMode && onSelectPlayer) {
        onSelectPlayer(null)
      }
    },
    [focusMode, onSelectPlayer]
  )

  // Handle Escape key to exit focus mode
  React.useEffect(() => {
    if (isZoneSelectionMode) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && focusMode && onSelectPlayer) {
        onSelectPlayer(null)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [focusMode, onSelectPlayer, isZoneSelectionMode])

  return (
    <div
      className={cn(
        "relative aspect-[2/3] w-full max-w-full bg-muted/30 rounded-lg overflow-hidden",
        className
      )}
      onClick={handlePitchClick}
      role="group"
      aria-label={
        isZoneSelectionMode
          ? "Select positions played on pitch"
          : "Player positions on pitch"
      }
    >
      {/* SVG Pitch Background */}
      <PitchBackground />

      <div
        className="absolute"
        style={{
          left: `${PITCH_OVERLAY_INSET_PCT.x}%`,
          right: `${PITCH_OVERLAY_INSET_PCT.x}%`,
          top: `${PITCH_OVERLAY_INSET_PCT.y}%`,
          bottom: `${PITCH_OVERLAY_INSET_PCT.y}%`,
        }}
      >
        <div className="relative h-full w-full">
          {/* Zone Selection Mode: Show all 10 selectable zones */}
          {isZoneSelectionMode && onZoneToggle && (
            <div className="grid h-full w-full grid-cols-3 grid-rows-4 gap-3 p-3">
              {ZONE_GRID_ROWS.flatMap((row, rowIndex) =>
                row.map((position, colIndex) => {
                  const key = `${rowIndex}-${colIndex}-${position ?? "empty"}`
                  if (!position) {
                    return <div key={key} aria-hidden="true" />
                  }
                  return (
                    <ZoneGridButton
                      key={key}
                      position={position}
                      selected={selectedZones.includes(position)}
                      onToggle={onZoneToggle}
                    />
                  )
                })
              )}
            </div>
          )}

          {/* Player Selection Mode: Heatmap zones (only in focus mode) */}
          {!isZoneSelectionMode &&
            focusMode &&
            heatmapZones.map((zone) => <HeatmapZone key={zone} position={zone} />)}

          {/* Player Selection Mode: Player cells */}
          {!isZoneSelectionMode &&
            positionedPlayers.map(({ player, x, y }) => (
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
                  onSelectPlayer?.(
                    player.id === selectedPlayerId ? null : player.id
                  )
                }
              />
            ))}
        </div>
      </div>
    </div>
  )
}

export { PitchView }
export type { PitchViewProps }

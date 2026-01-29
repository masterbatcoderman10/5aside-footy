"use client"

import * as React from "react"

import { AvatarImage } from "@/components/atoms/avatar-image"
import { Typography } from "@/components/atoms/typography"
import { Icon } from "@/components/atoms/icon"
import { Spinner } from "@/components/atoms/spinner"
import { Button } from "@/components/atoms/button"
import { Input } from "@/components/atoms/input"
import { Search, UserPlus } from "@/components/atoms/icons"
import { cn } from "@/lib/utils"

export type PlayerOption = {
  id: string
  userId: string
  name: string
  nickname: string | null
  avatarUrl: string | null
}

type PlayerSelectorProps = {
  players: PlayerOption[]
  selectedPlayerId: string | null
  onSelect: (playerId: string | null) => void
  placeholder?: string
  isLoading?: boolean
  disabled?: boolean
  searchQuery?: string
  onSearchChange?: (query: string) => void
  error?: string
  className?: string
}

export function PlayerSelector({
  players,
  selectedPlayerId,
  onSelect,
  placeholder = "Search players...",
  isLoading = false,
  disabled = false,
  searchQuery = "",
  onSearchChange,
  error,
  className,
}: PlayerSelectorProps) {
  const filteredPlayers = React.useMemo(() => {
    if (!searchQuery) return players
    const query = searchQuery.toLowerCase()
    return players.filter(
      (player) =>
        player.name.toLowerCase().includes(query) ||
        (player.nickname?.toLowerCase().includes(query) ?? false)
    )
  }, [players, searchQuery])

  const selectedPlayer = players.find((p) => p.id === selectedPlayerId)

  return (
    <div className={cn("space-y-4", className)}>
      {onSearchChange && (
        <div className="relative">
          <Icon
            icon={Search}
            size="sm"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10"
          />
          <Input
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled || isLoading}
            className="pl-10"
          />
        </div>
      )}

      {isLoading && (
        <div className="flex justify-center py-8">
          <Spinner size="md" />
        </div>
      )}

      {!isLoading && filteredPlayers.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-border bg-muted/30 py-8">
          <Icon icon={UserPlus} size="lg" className="mb-2 text-muted-foreground" />
          <Typography variant="body" className="text-muted-foreground">
            {searchQuery ? "No players found" : "No players available to promote"}
          </Typography>
        </div>
      )}

      {!isLoading && filteredPlayers.length > 0 && !selectedPlayerId && (
        <div className="max-h-60 overflow-y-auto space-y-2 rounded-md border border-border p-2">
          {filteredPlayers.map((player) => (
            <button
              key={player.id}
              onClick={() => onSelect(player.id)}
              disabled={disabled}
              className="flex w-full items-center gap-3 rounded-lg p-2 hover:bg-accent transition-colors text-left"
            >
              <AvatarImage
                src={player.avatarUrl || undefined}
                name={player.nickname || player.name}
                size="sm"
              />
              <div className="flex-1 min-w-0">
                <Typography variant="body" className="font-medium text-foreground truncate">
                  {player.nickname || player.name}
                </Typography>
                <Typography variant="caption" className="text-muted-foreground truncate">
                  {player.name}
                </Typography>
              </div>
            </button>
          ))}
        </div>
      )}

      {!isLoading && !error && selectedPlayer && (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4">
          <AvatarImage
            src={selectedPlayer.avatarUrl || undefined}
            name={selectedPlayer.nickname || selectedPlayer.name}
            size="md"
          />
          <div className="flex-1 min-w-0">
            <Typography variant="body" className="font-medium text-foreground truncate">
              {selectedPlayer.nickname || selectedPlayer.name}
            </Typography>
            <Typography variant="caption" className="text-muted-foreground truncate">
              {selectedPlayer.name}
            </Typography>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onSelect(null)}
            disabled={disabled}
          >
            Change
          </Button>
        </div>
      )}

      {error && (
        <Typography variant="caption" className="text-destructive">
          {error}
        </Typography>
      )}
    </div>
  )
}

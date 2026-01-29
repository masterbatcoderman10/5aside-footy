"use client"

import * as React from "react"
import { Plus, Pencil, AlertTriangle } from "@/components/atoms/icons"

import { Button } from "@/components/atoms/button"
import { Card, CardContent } from "@/components/atoms/card"
import { Icon } from "@/components/atoms/icon"
import { Input } from "@/components/atoms/input"
import { Switch } from "@/components/atoms/switch"
import { Typography } from "@/components/atoms/typography"
import { Spinner } from "@/components/atoms/spinner"
import { ErrorMessage } from "@/components/molecules/error-message"
import { PlayerListItem } from "@/components/molecules/player-list-item"
import type { RosterPlayer } from "@/types/roster"

interface RosterManagementListProps {
  players: RosterPlayer[]
  isLoading: boolean
  error?: string | null
  searchValue: string
  onSearchChange: (value: string) => void
  showArchived: boolean
  onToggleArchived: (value: boolean) => void
  onAddPlayer: () => void
  onEditPlayer: (player: RosterPlayer) => void
  onArchivePlayer: (player: RosterPlayer) => void
}

export function RosterManagementList({
  players,
  isLoading,
  error,
  searchValue,
  onSearchChange,
  showArchived,
  onToggleArchived,
  onAddPlayer,
  onEditPlayer,
  onArchivePlayer,
}: RosterManagementListProps) {
  const archiveToggleId = React.useId()
  const filteredPlayers = React.useMemo(() => {
    const query = searchValue.trim().toLowerCase()

    return players.filter((player) => {
      if (!showArchived && player.isArchived) return false
      if (!query) return true

      const nameMatch = player.name.toLowerCase().includes(query)
      const nicknameMatch = player.nickname?.toLowerCase().includes(query)
      const jerseyMatch = player.jerseyNumber ? String(player.jerseyNumber).includes(query) : false
      return nameMatch || nicknameMatch || jerseyMatch
    })
  }, [players, searchValue, showArchived])

  return (
    <Card className="border border-border bg-card">
      <CardContent className="space-y-6 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1">
            <Typography variant="h2">Roster</Typography>
            <Typography variant="caption" className="text-muted-foreground">
              Manage player profiles, jersey numbers, and claim status.
            </Typography>
          </div>
          <Button onClick={onAddPlayer} className="gap-2 self-start">
            <Icon icon={Plus} size="sm" />
            Add player
          </Button>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <Input
            placeholder="Search by name, nickname, or jersey number..."
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            className="md:max-w-sm"
          />
          <div className="flex items-center gap-2">
            <Switch
              checked={showArchived}
              onCheckedChange={onToggleArchived}
              aria-labelledby={archiveToggleId}
            />
            <Typography
              id={archiveToggleId}
              variant="caption"
              className="text-muted-foreground"
            >
              Show archived
            </Typography>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <ErrorMessage message={error} />
        ) : filteredPlayers.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
            <Typography variant="h4">No players found</Typography>
            <Typography variant="caption" className="text-muted-foreground">
              {searchValue
                ? "Try a different search or clear the filters."
                : "Add your first player to get started."}
            </Typography>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredPlayers.map((player) => (
              <PlayerListItem
                key={player.id}
                playerName={player.name}
                nickname={player.nickname}
                jerseyNumber={player.jerseyNumber}
                avatarSrc={player.profilePicture}
                isClaimed={Boolean(player.claimedUserId)}
                isArchived={player.isArchived}
                playerRole={player.claimedRole}
                actions={
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1"
                      onClick={() => onEditPlayer(player)}
                    >
                      <Icon icon={Pencil} size="sm" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1 text-destructive"
                      onClick={() => onArchivePlayer(player)}
                      disabled={player.isArchived}
                    >
                      <Icon icon={AlertTriangle} size="sm" />
                      Archive
                    </Button>
                  </>
                }
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

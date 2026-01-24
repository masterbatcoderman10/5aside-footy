"use client"

import * as React from "react"
import { Check, Search } from "lucide-react"
import { Input } from "@/components/atoms/input"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Skeleton } from "@/components/atoms/skeleton"
import { cn } from "@/lib/utils"
import type { UnclaimedPlayer } from "@/hooks/use-unclaimed-players"

interface ClaimProfileScreenProps {
  players: UnclaimedPlayer[]
  selectedPlayer: UnclaimedPlayer | null
  onSelectPlayer: (player: UnclaimedPlayer) => void
  isLoading?: boolean
}

export function ClaimProfileScreen({
  players,
  selectedPlayer,
  onSelectPlayer,
  isLoading = false,
}: ClaimProfileScreenProps) {
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredPlayers = React.useMemo(() => {
    if (!searchQuery.trim()) return players
    const query = searchQuery.toLowerCase()
    return players.filter(
      (player) =>
        player.name.toLowerCase().includes(query) ||
        player.nickname?.toLowerCase().includes(query)
    )
  }, [players, searchQuery])

  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Skeleton className="h-11 w-full rounded-xl" />
        </div>
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Icon
          icon={Search}
          size="sm"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="text"
          placeholder="Search players..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>

      {filteredPlayers.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <Typography variant="body" className="text-muted-foreground">
            {searchQuery
              ? "No players found matching your search"
              : "No unclaimed players available"}
          </Typography>
        </div>
      ) : (
        <div className="flex flex-col gap-2 max-h-[50vh] overflow-y-auto">
          {filteredPlayers.map((player) => {
            const isSelected = selectedPlayer?.id === player.id
            return (
              <Button
                key={player.id}
                variant={isSelected ? "default" : "ghost"}
                onClick={() => onSelectPlayer(player)}
                className={cn(
                  "justify-start gap-3 h-auto p-3 border-2",
                  isSelected
                    ? "bg-primary border-primary scale-[1.02]"
                    : "border-transparent bg-muted/30"
                )}
              >
                <AvatarImage
                  src={player.profilePicture || undefined}
                  name={player.name}
                  size="lg"
                />
                <div className="flex flex-col items-start">
                  <Typography variant="body" className="font-medium text-left">
                    {player.name}
                  </Typography>
                  {player.nickname && (
                    <Typography
                      variant="caption"
                      className="text-muted-foreground"
                    >
                      &quot;{player.nickname}&quot;
                    </Typography>
                  )}
                </div>
                {isSelected && (
                  <div className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-primary-foreground">
                    <Icon
                      icon={Check}
                      size="sm"
                      className="text-primary"
                    />
                  </div>
                )}
              </Button>
            )
          })}
        </div>
      )}
    </div>
  )
}

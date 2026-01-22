"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/atoms/input"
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
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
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
              <button
                key={player.id}
                type="button"
                onClick={() => onSelectPlayer(player)}
                className={cn(
                  "flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-all duration-200",
                  "hover:bg-teal-50/50",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  isSelected
                    ? "border-teal-500 bg-teal-50/50 scale-[1.02]"
                    : "border-transparent bg-muted/30"
                )}
              >
                <AvatarImage
                  src={player.profilePicture}
                  name={player.name}
                  size="lg"
                />
                <div className="flex flex-col">
                  <Typography variant="body" className="font-medium">
                    {player.name}
                  </Typography>
                  {player.nickname && (
                    <Typography variant="caption" className="text-muted-foreground">
                      &quot;{player.nickname}&quot;
                    </Typography>
                  )}
                </div>
                {isSelected && (
                  <div className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-teal-500">
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

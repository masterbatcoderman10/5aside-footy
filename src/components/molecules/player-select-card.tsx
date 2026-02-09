import * as React from "react"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Badge } from "@/components/atoms/badge"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface Player {
  id: string
  name: string
  nickname: string | null
  jerseyNumber: number | null
  profilePicture: string | null
}

type TeamAssignment = "home" | "away" | null

interface PlayerSelectCardProps {
  player: Player
  team: TeamAssignment
  onToggle: () => void
  className?: string
}

export function PlayerSelectCard({
  player,
  team,
  onToggle,
  className,
}: PlayerSelectCardProps) {
  const isHome = team === "home"
  const isAway = team === "away"
  const isAssigned = team !== null

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <div
      role="button"
      aria-pressed={isAssigned}
      aria-label={`${player.name} - ${
        isHome ? "Home team" : isAway ? "Away team" : "Not attending"
      }`}
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className={cn(
        // Base styles
        "relative flex flex-col items-center justify-center p-3 rounded-xl cursor-pointer",
        "transition-all duration-200 ease-in-out",
        "outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        
        // Home team state
        isHome && ["border-2 border-primary bg-primary/10", "scale-[1.02]", "opacity-100"],

        // Away team state
        isAway && ["border-2 border-bronze-500 bg-bronze-50", "scale-[1.02]", "opacity-100"],

        // Not attending state
        !isAssigned && [
          "border border-transparent bg-muted/40",
          "scale-100",
          "opacity-50",
          "hover:opacity-70 hover:border-muted-foreground/40",
        ],
        
        className
      )}
    >
      {/* Team indicator badge */}
      {isAssigned && (
        <Badge
          variant="outline"
          className={cn(
            "absolute top-2 left-2 h-5 min-w-[20px] justify-center border-transparent px-1.5 py-0 text-[10px] font-semibold uppercase",
            isHome && "bg-primary text-primary-foreground",
            isAway && "bg-bronze-500 text-bronze-50"
          )}
        >
          {isHome ? "H" : "A"}
        </Badge>
      )}

      {/* Jersey number badge */}
      {player.jerseyNumber !== null && (
        <div className="absolute top-2 right-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-muted px-1.5 text-xs font-medium text-muted-foreground">
          {player.jerseyNumber}
        </div>
      )}
      
      {/* Avatar */}
      <AvatarImage
        src={player.profilePicture ?? undefined}
        name={player.name}
        size="lg"
        className="mb-2"
      />
      
      {/* Player name */}
      <Typography
        variant="label"
        className="text-center truncate w-full max-w-[100%]"
        title={player.name}
      >
        {player.name}
      </Typography>
    </div>
  )
}

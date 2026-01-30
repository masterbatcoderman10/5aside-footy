import * as React from "react"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface Player {
  id: string
  name: string
  nickname: string | null
  jerseyNumber: number | null
  profilePicture: string | null
}

interface PlayerSelectCardProps {
  player: Player
  isSelected: boolean
  onToggle: () => void
  className?: string
}

export function PlayerSelectCard({
  player,
  isSelected,
  onToggle,
  className,
}: PlayerSelectCardProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      onToggle()
    }
  }

  return (
    <div
      role="button"
      aria-pressed={isSelected}
      tabIndex={0}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      className={cn(
        // Base styles
        "relative flex flex-col items-center justify-center p-3 rounded-xl cursor-pointer",
        "transition-all duration-200 ease-in-out",
        "outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2",
        
        // Selected state
        isSelected && [
          "border-2 border-teal-500 bg-teal-500/10",
          "scale-[1.02]",
          "opacity-100",
        ],
        
        // Unselected state
        !isSelected && [
          "border border-muted bg-card",
          "scale-100",
          "opacity-60",
          "hover:opacity-80 hover:border-muted-foreground",
        ],
        
        className
      )}
    >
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

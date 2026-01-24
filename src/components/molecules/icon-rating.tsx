import * as React from "react"
import { type LucideIcon } from "lucide-react"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface IconRatingProps {
  value: number
  onChange: (value: number) => void
  icon: LucideIcon
  label?: string
  count?: number
  className?: string
}

export function IconRating({
  value,
  onChange,
  icon,
  label,
  count = 5,
  className,
}: IconRatingProps) {
  const handleRatingClick = (rating: number) => {
    onChange(rating)
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <Typography variant="caption" className="text-muted-foreground">
          {label}
        </Typography>
      )}
      <div className="flex gap-1.5">
        {Array.from({ length: count }, (_, i) => {
          const ratingValue = i + 1
          const isActive = ratingValue <= value
          return (
            <button
              key={ratingValue}
              type="button"
              onClick={() => handleRatingClick(ratingValue)}
              className="transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label={`Rate ${ratingValue}`}
            >
              <Icon
                icon={icon}
                size="md"
                className={cn(
                  "transition-colors",
                  isActive ? "text-primary fill-primary" : "text-muted-foreground fill-muted-foreground/20"
                )}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}

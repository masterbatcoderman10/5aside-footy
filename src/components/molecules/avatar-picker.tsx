import * as React from "react"
import { Camera } from "lucide-react"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Icon } from "@/components/atoms/icon"
import { cn } from "@/lib/utils"

interface AvatarPickerProps {
  src?: string | null
  name: string
  onSelect: () => void
  size?: "sm" | "md" | "lg"
  className?: string
  hasError?: boolean
}

export function AvatarPicker({
  src,
  name,
  onSelect,
  size = "md",
  className,
  hasError = false,
}: AvatarPickerProps) {
  const sizeClasses = {
    sm: "h-20 w-20",
    md: "h-24 w-24",
    lg: "h-32 w-32",
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "relative rounded-full overflow-hidden",
        "bg-secondary text-secondary-foreground",
        "transition-all duration-200 hover:scale-105",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        sizeClasses[size],
        hasError && "ring-2 ring-destructive",
        className
      )}
      aria-label={`Change profile picture for ${name}`}
    >
      <AvatarImage src={src ?? undefined} name={name} size={size} className="h-full w-full" />
      <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity">
        <Icon icon={Camera} size={size === "sm" ? "sm" : size === "lg" ? "lg" : "md"} className="text-white" />
      </div>
    </button>
  )
}

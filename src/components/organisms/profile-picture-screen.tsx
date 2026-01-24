"use client"

import * as React from "react"
import { Camera } from "lucide-react"
import { Button } from "@/components/atoms/button"
import { Typography } from "@/components/atoms/typography"
import { Icon } from "@/components/atoms/icon"
import { cn, getInitials } from "@/lib/utils"
import { MAX_FILE_SIZE, isValidImageType } from "@/lib/validation/file"

interface ProfilePictureScreenProps {
  playerName: string
  selectedFile: File | null
  previewUrl: string | null
  onFileSelect: (file: File) => void
  onSkip: () => void
  error?: string
}

export function ProfilePictureScreen({
  playerName,
  selectedFile,
  previewUrl,
  onFileSelect,
  onSkip,
  error,
}: ProfilePictureScreenProps) {
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const [localError, setLocalError] = React.useState<string | null>(null)

  const displayError = error || localError

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setLocalError(null)

    if (!isValidImageType(file.type)) {
      setLocalError("Please select a JPEG, PNG, or WebP image")
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setLocalError("Image must be less than 5MB")
      return
    }

    onFileSelect(file)
  }

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <Typography variant="body" className="text-center text-muted-foreground">
        Add a profile picture so your teammates can recognize you
      </Typography>

      <Button
        type="button"
        onClick={handleAvatarClick}
        variant="ghost"
        className={cn(
          "relative h-32 w-32 rounded-full",
          "bg-secondary text-secondary-foreground",
          "transition-all duration-200 hover:scale-105",
          displayError && "ring-2 ring-destructive"
        )}
      >
        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Profile preview"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center">
            <span className="text-3xl font-medium">{getInitials(playerName)}</span>
          </div>
        )}
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity",
            previewUrl ? "opacity-0 hover:opacity-100" : "opacity-100"
          )}
        >
          <Icon icon={Camera} size="lg" className="text-white" />
        </div>
      </Button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {displayError && (
        <Typography variant="caption" className="text-destructive text-center">
          {displayError}
        </Typography>
      )}

      {selectedFile && (
        <Typography variant="caption" className="text-muted-foreground">
          Selected: {selectedFile.name}
        </Typography>
      )}

      <Button variant="ghost" onClick={onSkip} className="mt-2">
        Skip for now
      </Button>
    </div>
  )
}

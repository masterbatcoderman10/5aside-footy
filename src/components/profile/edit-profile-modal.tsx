"use client"

import * as React from "react"
import { Camera } from "lucide-react"
import { useQueryClient } from "@tanstack/react-query"
import { ModalLayout } from "@/components/templates/modal-layout"
import { Button } from "@/components/atoms/button"
import { FormField } from "@/components/molecules/form-field"
import { Pill } from "@/components/atoms/pill"
import { Typography } from "@/components/atoms/typography"
import { useToast } from "@/components/feedback/toast-provider"
import { supabaseClient } from "@/lib/supabase/client"
import { deleteProfilePictureByPath, uploadProfilePicture } from "@/lib/storage/profile-pictures"
import { cn } from "@/lib/utils"
import type { PlayerProfile, PreferredFooting } from "@/hooks/use-player-profile"

interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
  profile: PlayerProfile
  userId: string
}

const footingOptions: { value: PreferredFooting; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "both", label: "Both" },
]

const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"]
const BUCKET_PUBLIC_PREFIX = "/storage/v1/object/public/profile-pictures/"

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  const initials = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "")
  return initials.join("") || "??"
}

function extractStoragePath(url: string | null): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    const index = parsed.pathname.indexOf(BUCKET_PUBLIC_PREFIX)
    if (index === -1) return null
    return parsed.pathname.slice(index + BUCKET_PUBLIC_PREFIX.length)
  } catch {
    return null
  }
}

export function EditProfileModal({
  isOpen,
  onClose,
  profile,
  userId,
}: EditProfileModalProps) {
  const queryClient = useQueryClient()
  const { showToast } = useToast()
  const fileInputRef = React.useRef<HTMLInputElement>(null)

  const [nickname, setNickname] = React.useState(profile.nickname ?? "")
  const [preferredFooting, setPreferredFooting] = React.useState<PreferredFooting | null>(
    profile.preferredFooting
  )
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(profile.profilePicture)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [errors, setErrors] = React.useState<{
    nickname?: string
    picture?: string
  }>({})

  // Reset form when profile changes or modal opens
  React.useEffect(() => {
    if (isOpen) {
      setNickname(profile.nickname ?? "")
      setPreferredFooting(profile.preferredFooting)
      setSelectedFile(null)
      setPreviewUrl(profile.profilePicture)
      setErrors({})
    }
  }, [isOpen, profile])

  // Clean up preview URL on unmount
  React.useEffect(() => {
    return () => {
      if (previewUrl && previewUrl !== profile.profilePicture) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl, profile.profilePicture])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setErrors((prev) => ({ ...prev, picture: undefined }))

    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrors((prev) => ({ ...prev, picture: "Please select a JPEG, PNG, or WebP image" }))
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setErrors((prev) => ({ ...prev, picture: "Image must be less than 5MB" }))
      return
    }

    setSelectedFile(file)
    if (previewUrl && previewUrl !== profile.profilePicture) {
      URL.revokeObjectURL(previewUrl)
    }
    setPreviewUrl(URL.createObjectURL(file))
  }

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const validate = (): boolean => {
    const newErrors: typeof errors = {}

    if (nickname.trim().length > 0 && nickname.trim().length < 2) {
      newErrors.nickname = "Nickname must be at least 2 characters"
    }

    if (nickname.trim().length > 100) {
      newErrors.nickname = "Nickname must be less than 100 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validate()) return

    setIsSubmitting(true)
    const previousProfile = queryClient.getQueryData<PlayerProfile>([
      "playerProfile",
      profile.id,
    ])
    const previousUser = queryClient.getQueryData([
      "currentUser",
    ])

    try {
      const supabase = supabaseClient()
      let avatarUrl: string | null = null

      // Upload new profile picture if selected
      if (selectedFile) {
        const result = await uploadProfilePicture(userId, selectedFile)
        if (result.error) {
          setErrors((prev) => ({ ...prev, picture: result.error }))
          setIsSubmitting(false)
          return
        }
        avatarUrl = result.url
      }

      // Build update object
      const updates: Record<string, unknown> = {}

      if (nickname.trim() !== (profile.nickname ?? "")) {
        updates.nickname = nickname.trim() || null
      }

      if (preferredFooting !== profile.preferredFooting) {
        updates.preferred_footing = preferredFooting
      }

      if (avatarUrl) {
        updates.profile_picture = avatarUrl
      }

      const typedUpdates = updates as {
        nickname?: string | null
        preferred_footing?: PreferredFooting | null
      }

      const optimisticProfile = {
        ...profile,
        nickname: typedUpdates.nickname ?? profile.nickname,
        preferredFooting: typedUpdates.preferred_footing ?? profile.preferredFooting,
        profilePicture: avatarUrl ?? profile.profilePicture,
      }

      queryClient.setQueryData(["playerProfile", profile.id], optimisticProfile)
      queryClient.setQueryData(["currentUser"], (current) => {
        if (!current || typeof current !== "object") return current
        return {
          ...current,
          playerNickname: optimisticProfile.nickname,
          playerAvatarUrl: optimisticProfile.profilePicture,
        }
      })

      // Only update if there are changes
      if (Object.keys(updates).length > 0) {
        const { error } = await supabase
          .from("players")
          .update(updates)
          .eq("id", profile.id)

        if (error) {
          showToast({ message: `Failed to update profile: ${error.message}`, variant: "error" })
          if (previousProfile) {
            queryClient.setQueryData(["playerProfile", profile.id], previousProfile)
          }
          if (previousUser) {
            queryClient.setQueryData(["currentUser"], previousUser)
          }
          setIsSubmitting(false)
          return
        }
      }

      if (avatarUrl && profile.profilePicture) {
        const previousPath = extractStoragePath(profile.profilePicture)
        if (previousPath && previousPath !== extractStoragePath(avatarUrl)) {
          await deleteProfilePictureByPath(previousPath)
        }
      }

      // Invalidate queries to refresh data
      await queryClient.invalidateQueries({ queryKey: ["playerProfile", profile.id] })
      await queryClient.invalidateQueries({ queryKey: ["currentUser"] })

      showToast({ message: "Profile updated successfully", variant: "success" })
      onClose()
    } catch (error) {
      showToast({
        message: error instanceof Error ? error.message : "Something went wrong",
        variant: "error",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const hasChanges =
    nickname.trim() !== (profile.nickname ?? "") ||
    preferredFooting !== profile.preferredFooting ||
    selectedFile !== null

  return (
    <ModalLayout
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Profile"
      description="Update your profile information"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!hasChanges || isSubmitting} isLoading={isSubmitting}>
            Save Changes
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Profile Picture */}
        <div className="flex flex-col items-center gap-3">
          <Typography variant="caption" className="self-start text-foreground">
            Profile Picture
          </Typography>
          <button
            type="button"
            onClick={handleAvatarClick}
            className={cn(
              "relative h-24 w-24 rounded-full overflow-hidden",
              "bg-secondary text-secondary-foreground",
              "transition-all duration-200 hover:scale-105",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              errors.picture && "ring-2 ring-rose-700"
            )}
          >
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-2xl font-medium">{getInitials(profile.name)}</span>
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100">
              <Camera className="h-6 w-6 text-white" />
            </div>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          {errors.picture && (
            <Typography variant="micro" className="text-rose-700">
              {errors.picture}
            </Typography>
          )}
          <Typography variant="micro" className="text-muted-foreground">
            Click to change photo
          </Typography>
        </div>

        {/* Nickname */}
        <FormField
          label="Nickname"
          description="Your display name on the team"
          error={errors.nickname}
          inputProps={{
            value: nickname,
            onChange: (e) => {
              setNickname(e.target.value)
              setErrors((prev) => ({ ...prev, nickname: undefined }))
            },
            placeholder: profile.name,
            maxLength: 100,
          }}
        />

        {/* Preferred Footing */}
        <div className="space-y-2">
          <Typography variant="caption" className="text-foreground">
            Preferred Foot
          </Typography>
          <div className="flex gap-2">
            {footingOptions.map((option) => (
              <Pill
                key={option.value}
                label={option.label}
                selected={preferredFooting === option.value}
                onSelectionChange={() => setPreferredFooting(option.value)}
                className="flex-1"
              />
            ))}
          </div>
        </div>
      </div>
    </ModalLayout>
  )
}

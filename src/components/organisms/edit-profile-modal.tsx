"use client"

import * as React from "react"
import { useQueryClient } from "@tanstack/react-query"

import { AvatarPicker } from "@/components/molecules/avatar-picker"
import { Button } from "@/components/atoms/button"
import { FormField } from "@/components/molecules/form-field"
import { Select, type SelectOption } from "@/components/atoms/select"
import { Typography } from "@/components/atoms/typography"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/components/organisms/toast-provider"
import { supabaseClient } from "@/lib/supabase/client"
import { deleteProfilePictureByPath, uploadProfilePicture } from "@/lib/storage/profile-pictures"
import { MAX_FILE_SIZE, isValidImageType } from "@/lib/validation/file"
import type { PlayerProfile, PreferredFooting } from "@/hooks/use-player-profile"

interface EditProfileModalProps {
  isOpen: boolean
  onClose: () => void
  profile: PlayerProfile
  userId: string
}

const footingOptions: SelectOption[] = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "both", label: "Both" },
]

const BUCKET_PUBLIC_PREFIX = "/storage/v1/object/public/avatars/"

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
  const preferredFootId = React.useId()

  const [nickname, setNickname] = React.useState(profile.nickname ?? "")
  const [preferredFooting, setPreferredFooting] = React.useState<PreferredFooting | null>(
    profile.preferredFooting
  )
  const [jerseyNumber, setJerseyNumber] = React.useState(
    profile.jerseyNumber ? String(profile.jerseyNumber) : ""
  )
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(profile.profilePicture)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [errors, setErrors] = React.useState<{
    nickname?: string
    picture?: string
    jerseyNumber?: string
  }>({})

  React.useEffect(() => {
    if (isOpen) {
      setNickname(profile.nickname ?? "")
      setPreferredFooting(profile.preferredFooting)
      setJerseyNumber(profile.jerseyNumber ? String(profile.jerseyNumber) : "")
      setSelectedFile(null)
      setPreviewUrl(profile.profilePicture)
      setErrors({})
    }
  }, [isOpen, profile])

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

    if (!isValidImageType(file.type)) {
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
    const trimmedNickname = nickname.trim()
    const trimmedJersey = jerseyNumber.trim()

    if (trimmedNickname.length > 0 && trimmedNickname.length < 2) {
      newErrors.nickname = "Nickname must be at least 2 characters"
    }

    if (trimmedNickname.length > 100) {
      newErrors.nickname = "Nickname must be less than 100 characters"
    }

    if (trimmedJersey.length > 0) {
      const parsedJersey = Number(trimmedJersey)
      if (!Number.isInteger(parsedJersey)) {
        newErrors.jerseyNumber = "Jersey number must be a whole number"
      } else if (parsedJersey < 1 || parsedJersey > 99) {
        newErrors.jerseyNumber = "Jersey number must be between 1 and 99"
      }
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

      if (selectedFile) {
        const result = await uploadProfilePicture(userId, selectedFile)
        if (result.error) {
          setErrors((prev) => ({ ...prev, picture: result.error }))
          setIsSubmitting(false)
          return
        }
        avatarUrl = result.url ?? null
      }

      const updates: Record<string, unknown> = {}
      const trimmedNickname = nickname.trim()
      const trimmedJersey = jerseyNumber.trim()
      const parsedJerseyNumber = trimmedJersey.length > 0 ? Number(trimmedJersey) : null

      if (trimmedNickname !== (profile.nickname ?? "")) {
        updates.nickname = trimmedNickname || null
      }

      if (preferredFooting !== profile.preferredFooting) {
        updates.preferred_footing = preferredFooting
      }

      if (parsedJerseyNumber !== profile.jerseyNumber) {
        updates.jersey_number = parsedJerseyNumber
      }

      if (avatarUrl) {
        updates.profile_picture = avatarUrl
      }

      const typedUpdates = updates as {
        nickname?: string | null
        preferred_footing?: PreferredFooting | null
        jersey_number?: number | null
      }

      const optimisticProfile = {
        ...profile,
        nickname: typedUpdates.nickname ?? profile.nickname,
        preferredFooting: typedUpdates.preferred_footing ?? profile.preferredFooting,
        jerseyNumber: typedUpdates.jersey_number ?? profile.jerseyNumber,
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

  const currentJersey = profile.jerseyNumber ? String(profile.jerseyNumber) : ""
  const hasChanges =
    nickname.trim() !== (profile.nickname ?? "") ||
    preferredFooting !== profile.preferredFooting ||
    jerseyNumber.trim() !== currentJersey ||
    selectedFile !== null

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onClose()
        }
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>Update your profile information</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-col items-center gap-3">
            <Typography variant="caption" className="self-start text-foreground">
              Profile Picture
            </Typography>
            <AvatarPicker
              src={previewUrl}
              name={profile.name}
              onSelect={handleAvatarClick}
              size="lg"
              hasError={Boolean(errors.picture)}
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />
            {errors.picture && (
              <Typography variant="micro" className="text-destructive">
                {errors.picture}
              </Typography>
            )}
            <Typography variant="micro" className="text-muted-foreground">
              Click to change photo
            </Typography>
          </div>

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

          <div className="space-y-2">
            <Typography as="label" variant="caption" htmlFor={preferredFootId}>
              Preferred Foot
            </Typography>
            <Select
              id={preferredFootId}
              options={footingOptions}
              value={preferredFooting ?? undefined}
              onChange={(value) => setPreferredFooting(value as PreferredFooting)}
              placeholder="Select foot"
              aria-label="Preferred foot"
            />
          </div>

          <FormField
            label="Jersey Number"
            description="Optional - must be unique (1-99)"
            error={errors.jerseyNumber}
            inputProps={{
              type: "number",
              value: jerseyNumber,
              onChange: (e) => {
                setJerseyNumber(e.target.value)
                setErrors((prev) => ({ ...prev, jerseyNumber: undefined }))
              },
              placeholder: "e.g. 10",
              min: 1,
              max: 99,
            }}
          />
        </div>

        <DialogFooter className="pt-4">
          <Button variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!hasChanges || isSubmitting} isLoading={isSubmitting}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

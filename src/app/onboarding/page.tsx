"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { WizardLayout } from "@/components/templates/wizard-layout"
import { ClaimProfileScreen } from "@/components/organisms/claim-profile-screen"
import {
  PlayerAttributesScreen,
  type PreferredFooting,
} from "@/components/organisms/player-attributes-screen"
import { ProfilePictureScreen } from "@/components/organisms/profile-picture-screen"
import { OnboardingComplete } from "@/components/organisms/onboarding-complete"
import { useCurrentUser } from "@/hooks/use-current-user"
import { useUnclaimedPlayers, type UnclaimedPlayer } from "@/hooks/use-unclaimed-players"
import { uploadProfilePicture } from "@/lib/storage/profile-pictures"
import { supabaseClient } from "@/lib/supabase/client"
import { useToast } from "@/components/organisms/toast-provider"

const STORAGE_KEY = "5aside-onboarding-state"

interface OnboardingState {
  step: number
  selectedPlayerId?: string
  nickname: string
  preferredFooting: PreferredFooting | null
  jerseyNumber: string
}

const STEP_TITLES = [
  "Claim Your Profile",
  "Player Details",
  "Profile Picture",
]

const STEP_DESCRIPTIONS = [
  "Select your player profile from the list",
  "Tell us about your playing style",
  "Add a photo so teammates recognize you",
]

export default function OnboardingPage() {
  const router = useRouter()
  const { user, isLoading: userLoading } = useCurrentUser()
  const { players, isLoading: playersLoading } = useUnclaimedPlayers()
  const { showToast } = useToast()

  const [state, setState] = React.useState<OnboardingState>({
    step: 1,
    nickname: "",
    preferredFooting: null,
    jerseyNumber: "",
  })
  const [selectedPlayer, setSelectedPlayer] = React.useState<UnclaimedPlayer | null>(null)
  const [profileFile, setProfileFile] = React.useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isComplete, setIsComplete] = React.useState(false)
  const [errors, setErrors] = React.useState<{
    nickname?: string
    jersey?: string
    upload?: string
  }>({})

  // Load state from localStorage on mount
  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as OnboardingState
        setState(parsed)
      }
    } catch {
      // Ignore parse errors
    }
  }, [])

  // Find selected player from saved state
  React.useEffect(() => {
    if (state.selectedPlayerId && players.length > 0 && !selectedPlayer) {
      const player = players.find((p) => p.id === state.selectedPlayerId)
      if (player) {
        setSelectedPlayer(player)
        if (!state.nickname) {
          setState((s) => ({ ...s, nickname: player.nickname || player.name }))
        }
      }
    }
  }, [state.selectedPlayerId, players, selectedPlayer, state.nickname])

  // Save state to localStorage when it changes
  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Ignore storage errors
    }
  }, [state])

  // Handle file preview URL cleanup
  React.useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  const handleSelectPlayer = (player: UnclaimedPlayer) => {
    if (user?.playerId && user.playerId !== player.id) {
      showToast({
        message: "You already have a player profile assigned. Please continue onboarding.",
        variant: "error",
      })
      return
    }
    setSelectedPlayer(player)
    setState((s) => ({
      ...s,
      selectedPlayerId: player.id,
      nickname: player.nickname || player.name,
    }))
  }

  const handleFileSelect = (file: File) => {
    setProfileFile(file)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setPreviewUrl(URL.createObjectURL(file))
    setErrors((e) => ({ ...e, upload: undefined }))
  }

  const handleSkipPicture = () => {
    setProfileFile(null)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setPreviewUrl(null)
    handleSubmit(true)
  }

  const validateStep = (): boolean => {
    const newErrors: typeof errors = {}

    if (state.step === 1) {
      if (!selectedPlayer) {
        showToast({ message: "Please select a player profile", variant: "error" })
        return false
      }
    }

    if (state.step === 2) {
      if (!state.nickname.trim() || state.nickname.trim().length < 2) {
        newErrors.nickname = "Nickname must be at least 2 characters"
      }
      if (!state.preferredFooting) {
        showToast({ message: "Please select your preferred foot", variant: "error" })
        return false
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const checkJerseyUnique = async (jerseyNumber: number): Promise<boolean> => {
    const supabase = supabaseClient()
    const { data, error } = await supabase
      .from("players")
      .select("id")
      .eq("jersey_number", jerseyNumber)
      .eq("is_archived", false)
      .maybeSingle()

    if (error) {
      showToast({
        message: `Unable to validate jersey number: ${error.message}`,
        variant: "error",
      })
      setErrors((prev) => ({
        ...prev,
        jersey: "Unable to validate jersey number right now",
      }))
      return false
    }

    // If we find a player with this jersey number (excluding our selected player)
    if (data && data.id !== selectedPlayer?.id) {
      return false
    }
    return true
  }

  const handleSubmit = async (skipPicture = false) => {
    if (!selectedPlayer || !user) return

    setIsSubmitting(true)
    setErrors({})

    try {
      const supabase = supabaseClient()
      const effectivePlayerId = user.playerId ?? selectedPlayer.id
      let avatarUrl: string | null = null

      if (user.playerId && user.playerId !== selectedPlayer.id) {
        showToast({
          message: "This player profile is already claimed by your account.",
          variant: "error",
        })
        setIsSubmitting(false)
        return
      }

      const { data: claimedUser, error: claimCheckError } = await supabase
        .from("users")
        .select("id")
        .eq("player_id", effectivePlayerId)
        .maybeSingle()

      if (claimCheckError) {
        showToast({
          message: `Unable to verify player claim: ${claimCheckError.message}`,
          variant: "error",
        })
        setIsSubmitting(false)
        return
      }

      if (claimedUser && claimedUser.id !== user.id) {
        showToast({
          message: "This player profile was just claimed. Please pick another.",
          variant: "error",
        })
        setIsSubmitting(false)
        return
      }

      // Upload profile picture if provided
      if (!skipPicture && profileFile) {
        const result = await uploadProfilePicture(user.id, profileFile)
        if (result.error) {
          setErrors({ upload: result.error })
          setIsSubmitting(false)
          return
        }
        avatarUrl = result.url ?? null
      }

      // Validate jersey number if provided
      const jerseyNumber = state.jerseyNumber ? parseInt(state.jerseyNumber, 10) : null
      if (jerseyNumber !== null) {
        const isUnique = await checkJerseyUnique(jerseyNumber)
        if (!isUnique) {
          setErrors({ jersey: "This jersey number is already taken" })
          setIsSubmitting(false)
          return
        }
      }

      // Update player record
      const playerUpdate: Record<string, unknown> = {
        nickname: state.nickname.trim(),
        preferred_footing: state.preferredFooting,
      }

      if (jerseyNumber !== null) {
        playerUpdate.jersey_number = jerseyNumber
      }

      if (avatarUrl) {
        playerUpdate.profile_picture = avatarUrl
      }

      if (!user.playerId) {
        const { error: claimError } = await supabase
          .from("users")
          .update({ player_id: effectivePlayerId })
          .eq("id", user.id)

        if (claimError) {
          if (claimError.code === "23505") {
            showToast({
              message: "This player profile was just claimed. Please pick another.",
              variant: "error",
            })
          } else {
            showToast({
              message: `Failed to claim player profile: ${claimError.message}`,
              variant: "error",
            })
          }
          setIsSubmitting(false)
          return
        }
      }

      const { error: playerError } = await supabase
        .from("players")
        .update(playerUpdate)
        .eq("id", effectivePlayerId)

      if (playerError) {
        if (playerError.code === "23505" && playerError.details?.includes("jersey_number")) {
          setErrors({ jersey: "This jersey number is already taken" })
        } else if (playerError.message.includes("row-level security")) {
          showToast({
            message: "Profile update blocked by policy. Please contact an admin.",
            variant: "error",
          })
        } else {
          showToast({
            message: `Failed to update player: ${playerError.message}`,
            variant: "error",
          })
        }
        setIsSubmitting(false)
        return
      }

      // Update user record
      const { error: userError } = await supabase
        .from("users")
        .update({
          onboarding_completed: true,
        })
        .eq("id", user.id)

      if (userError) {
        if (userError.code === "23505") {
          showToast({
            message: "This player profile was just claimed. Please pick another.",
            variant: "error",
          })
        } else {
          showToast({
            message: `Failed to complete onboarding: ${userError.message}`,
            variant: "error",
          })
        }
        setIsSubmitting(false)
        return
      }

      // Clear localStorage
      localStorage.removeItem(STORAGE_KEY)

      // Show success state
      setPreviewUrl(avatarUrl)
      setIsComplete(true)
    } catch (error) {
      showToast({
        message: error instanceof Error ? error.message : "Something went wrong",
        variant: "error",
      })
      setIsSubmitting(false)
    }
  }

  const handleNext = async () => {
    if (!validateStep()) return

    if (state.step === 2) {
      // Validate jersey number uniqueness before proceeding
      if (state.jerseyNumber) {
        const jerseyNumber = parseInt(state.jerseyNumber, 10)
        if (isNaN(jerseyNumber) || jerseyNumber < 1 || jerseyNumber > 99) {
          setErrors({ jersey: "Jersey number must be between 1 and 99" })
          return
        }
        const isUnique = await checkJerseyUnique(jerseyNumber)
        if (!isUnique) {
          setErrors({ jersey: "This jersey number is already taken" })
          return
        }
      }
    }

    if (state.step === 3) {
      await handleSubmit()
      return
    }

    setState((s) => ({ ...s, step: s.step + 1 }))
  }

  const handleBack = () => {
    if (state.step > 1) {
      setState((s) => ({ ...s, step: s.step - 1 }))
    }
  }

  // Redirect if already onboarded
  React.useEffect(() => {
    if (!userLoading && user?.onboardingCompleted) {
      router.replace("/dashboard")
    }
  }, [userLoading, user, router])

  React.useEffect(() => {
    if (!user || user.onboardingCompleted || selectedPlayer || !user.playerId) return

    const supabase = supabaseClient()

    const applyPlayer = (player: UnclaimedPlayer) => {
      setSelectedPlayer(player)
      setState((s) => ({
        ...s,
        selectedPlayerId: player.id,
        nickname: s.nickname || player.nickname || player.name,
        step: Math.max(s.step, 2),
      }))
    }

    // We've verified user.playerId is truthy at line 400, capture it for closure
    const playerId = user.playerId

    if (user.playerName) {
      applyPlayer({
        id: playerId,
        name: user.playerName,
        nickname: user.playerNickname,
        profilePicture: user.playerAvatarUrl,
      })
      return
    }

    const fetchPlayer = async () => {
      try {
        const { data, error } = await supabase
          .from("players")
          .select("id, name, nickname, profile_picture")
          .eq("id", playerId)
          .single()

        if (error || !data) {
          showToast({
            message: error?.message ?? "Unable to load your player profile",
            variant: "error",
          })
          return
        }
        applyPlayer({
          id: data.id,
          name: data.name,
          nickname: data.nickname,
          profilePicture: data.profile_picture,
        })
      } catch (error: unknown) {
        showToast({
          message: error instanceof Error ? error.message : "Unable to load your player profile",
          variant: "error",
        })
      }
    }
    fetchPlayer()
  }, [user, selectedPlayer, showToast])

  // Show completion screen
  if (isComplete && selectedPlayer) {
    return (
      <div className="min-h-screen bg-background p-4">
        <OnboardingComplete
          playerName={selectedPlayer.name}
          playerNickname={state.nickname}
          avatarUrl={previewUrl}
        />
      </div>
    )
  }

  const isNextDisabled =
    (state.step === 1 && !selectedPlayer) ||
    (state.step === 2 && (!state.nickname.trim() || !state.preferredFooting))

  return (
    <WizardLayout
      currentStep={state.step}
      totalSteps={3}
      title={STEP_TITLES[state.step - 1]}
      description={STEP_DESCRIPTIONS[state.step - 1]}
      onNext={handleNext}
      onBack={state.step > 1 ? handleBack : undefined}
      isNextDisabled={isNextDisabled}
      isLoading={isSubmitting}
      nextLabel={state.step === 3 ? "Join Team" : "Next"}
    >
      {state.step === 1 && (
        <ClaimProfileScreen
          players={players}
          selectedPlayer={selectedPlayer}
          onSelectPlayer={handleSelectPlayer}
          isLoading={playersLoading}
        />
      )}

      {state.step === 2 && (
        <PlayerAttributesScreen
          nickname={state.nickname}
          preferredFooting={state.preferredFooting}
          jerseyNumber={state.jerseyNumber}
          onNicknameChange={(value) => {
            setState((s) => ({ ...s, nickname: value }))
            setErrors((e) => ({ ...e, nickname: undefined }))
          }}
          onFootingChange={(footing) =>
            setState((s) => ({ ...s, preferredFooting: footing }))
          }
          onJerseyNumberChange={(value) => {
            setState((s) => ({ ...s, jerseyNumber: value }))
            setErrors((e) => ({ ...e, jersey: undefined }))
          }}
          nicknameError={errors.nickname}
          jerseyError={errors.jersey}
        />
      )}

      {state.step === 3 && selectedPlayer && (
        <ProfilePictureScreen
          playerName={selectedPlayer.name}
          selectedFile={profileFile}
          previewUrl={previewUrl}
          onFileSelect={handleFileSelect}
          onSkip={handleSkipPicture}
          error={errors.upload}
        />
      )}
    </WizardLayout>
  )
}

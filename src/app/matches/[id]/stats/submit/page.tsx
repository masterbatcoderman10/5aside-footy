"use client"

import { useEffect, useMemo, useRef } from "react"
import { useParams, useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"

import { WizardLayout } from "@/components/templates/wizard-layout"
import { useStatsWizard } from "@/hooks/use-stats-wizard"
import { useToast } from "@/components/organisms/toast-provider"
import { useCurrentUser } from "@/hooks/use-current-user"
import { Typography } from "@/components/atoms/typography"
import { Spinner } from "@/components/atoms/spinner"
import {
  PositionsStep,
  PerformanceStep,
  BestGoalStep,
  SummaryStep,
} from "@/components/templates/stats-wizard"

interface MatchStatsResponse {
  matchId: string
  homeScore: number
  awayScore: number
  totalReportedGoals: number
  remainingGoalsToReport: number
  stats: Array<{
    playerId: string
    playerName: string
    playerAvatar: string | null
    goals: number
    assists: number
    positions: string[]
    hasSubmitted: boolean
    submittedAt: string | null
  }>
}

interface MatchResponse {
  data: {
    id: string
    match_date: string
    venue: { name: string } | null
    home_score: number
    away_score: number
  }
}

function getStepTitle(step: number, hasGoals: boolean): string {
  switch (step) {
    case 1:
      return "Positions"
    case 2:
      return "Performance"
    case 3:
      return hasGoals ? "Best Goal" : "Summary"
    case 4:
      return "Summary"
    default:
      return ""
  }
}

function getStepDescription(step: number): string {
  switch (step) {
    case 1:
      return "Where did you play?"
    case 2:
      return "Goals and assists"
    case 3:
      return "Describe your best goal"
    case 4:
      return "Review your stats"
    default:
      return ""
  }
}

export default function StatsSubmitPage() {
  const params = useParams()
  const router = useRouter()
  const { showToast } = useToast()
  const wizard = useStatsWizard()
  const { user, isLoading: userLoading } = useCurrentUser()

  const matchId = params.id as string

  // Get player ID from user
  const playerId = user?.playerId ?? null

  // Fetch match details
  const { data: matchData, isLoading: matchLoading } = useQuery({
    queryKey: ["match", matchId],
    queryFn: async (): Promise<MatchResponse> => {
      const res = await fetch(`/api/matches/${matchId}`)
      if (!res.ok) throw new Error("Failed to fetch match")
      return res.json()
    },
    enabled: !!matchId,
  })

  // Fetch match stats to check attendance and existing submission
  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ["matchStats", matchId],
    queryFn: async (): Promise<MatchStatsResponse> => {
      const res = await fetch(`/api/matches/${matchId}/stats`)
      if (!res.ok) throw new Error("Failed to fetch stats")
      return res.json()
    },
    enabled: !!matchId && !!playerId,
  })

  // Refs to track if validation has been completed and redirects triggered
  const validationRanRef = useRef(false)
  const redirectTriggeredRef = useRef(false)

  // Calculate validation result (without side effects)
  const validationResult = useMemo(() => {
    if (statsLoading || userLoading || !statsData || !playerId) {
      return { status: "loading" as const }
    }

    const playerStats = statsData.stats.find((s) => s.playerId === playerId)

    if (!playerStats) {
      return { status: "not-attendee" as const }
    }

    if (playerStats.hasSubmitted) {
      return { status: "already-submitted" as const }
    }

    return { status: "valid" as const, playerStats }
  }, [statsData, playerId, statsLoading, userLoading])

  // Handle redirects based on validation (separate effect for side effects)
  useEffect(() => {
    if (validationResult.status === "loading") return
    if (redirectTriggeredRef.current) return

    if (validationResult.status === "not-attendee") {
      redirectTriggeredRef.current = true
      showToast({
        variant: "error",
        message: "You did not attend this match.",
      })
      router.push(`/matches/${matchId}`)
      return
    }

    if (validationResult.status === "already-submitted") {
      redirectTriggeredRef.current = true
      showToast({
        variant: "info",
        message: "You have already submitted stats for this match.",
      })
      router.push(`/matches/${matchId}`)
      return
    }
  }, [validationResult, matchId, router, showToast])

  // Set match info in wizard (only once when validated)
  useEffect(() => {
    if (validationResult.status !== "valid") return
    if (validationRanRef.current) return
    if (!matchData?.data) return

    validationRanRef.current = true
    wizard.setMatchInfo({
      matchId,
      homeScore: matchData.data.home_score,
      awayScore: matchData.data.away_score,
      matchDate: matchData.data.match_date,
      venue: matchData.data.venue?.name || "Unknown",
    })
  }, [validationResult, matchData, matchId, wizard])

  // Loading state
  const isLoading = userLoading || matchLoading || statsLoading || validationResult.status === "loading"

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background">
        <Spinner size="lg" />
        <Typography variant="body" className="mt-4 text-muted-foreground">
          Loading...
        </Typography>
      </div>
    )
  }

  // Not authenticated
  if (!user) {
    router.push("/auth/login")
    return null
  }

  // Validation failed (redirect handled in useEffect)
  if (validationResult.status !== "valid") {
    return null
  }

  const handleNext = async () => {
    if (wizard.isSubmitting) return

    // Validate current step
    if (wizard.currentStep === 1 && !wizard.canGoNext) {
      showToast({
        variant: "warning",
        message: "Please select at least one position.",
      })
      return
    }

    if (wizard.currentStep === 3) {
      if (wizard.data.goals > 1 && wizard.data.selectedBestGoalNumber === null) {
        showToast({
          variant: "warning",
          message: "Please select your best goal.",
        })
        return
      }
      if (!wizard.canGoNext) {
        showToast({
          variant: "warning",
          message: "Please describe your best goal (min 3 characters).",
        })
        return
      }
    }

    // Submit on final step
    if (wizard.currentStep === 4) {
      const success = await wizard.submitStats()
      if (success) {
        showToast({ variant: "success", message: "Stats submitted successfully!" })
        router.push(`/matches/${matchId}`)
      } else {
        showToast({ 
          variant: "error", 
          message: wizard.error || "Failed to submit stats. Please try again."
        })
      }
      return
    }

    wizard.goToNextStep()
  }

  const handleBack = () => {
    if (wizard.currentStep === 1) {
      router.push(`/matches/${matchId}`)
      return
    }
    wizard.goToPrevStep()
  }

  const renderStepContent = () => {
    switch (wizard.currentStep) {
      case 1:
        return (
          <PositionsStep
            selectedPositions={wizard.data.positions}
            onTogglePosition={wizard.togglePosition}
          />
        )
      case 2:
        return (
          <PerformanceStep
            goals={wizard.data.goals}
            assists={wizard.data.assists}
            onGoalsChange={wizard.setGoals}
            onAssistsChange={wizard.setAssists}
            matchScore={{
              home: wizard.matchInfo?.homeScore ?? 0,
              away: wizard.matchInfo?.awayScore ?? 0,
            }}
          />
        )
      case 3:
        return (
          <BestGoalStep
            goalCount={wizard.data.goals}
            selectedGoalNumber={wizard.data.selectedBestGoalNumber}
            description={wizard.data.bestGoalDescription}
            footUsed={wizard.data.bestGoalFootUsed}
            onSelectGoal={wizard.setBestGoalNumber}
            onDescriptionChange={wizard.setBestGoalDescription}
            onFootChange={wizard.setBestGoalFootUsed}
          />
        )
      case 4:
        return (
          <SummaryStep
            playerName={user?.playerName || "Player"}
            playerAvatarUrl={user?.playerAvatarUrl ?? undefined}
            positions={wizard.data.positions}
            goals={wizard.data.goals}
            assists={wizard.data.assists}
            bestGoalDescription={wizard.data.goals > 0 ? wizard.data.bestGoalDescription : undefined}
            onConfirm={handleNext}
            isSubmitting={wizard.isSubmitting}
            isSuccess={wizard.isSuccess}
          />
        )
      default:
        return null
    }
  }

  // Hide footer buttons on step 4 since SummaryStep has swipe-to-confirm
  const showFooter = wizard.currentStep !== 4

  return (
    <WizardLayout
      currentStep={wizard.effectiveStep}
      totalSteps={wizard.totalSteps}
      title={getStepTitle(wizard.currentStep, wizard.data.goals > 0)}
      description={getStepDescription(wizard.currentStep)}
      onNext={showFooter ? handleNext : undefined}
      onBack={handleBack}
      isNextDisabled={wizard.isSubmitting || !wizard.canGoNext}
      isBackDisabled={false}
      isLoading={wizard.isSubmitting}
      nextLabel={wizard.currentStep === 4 ? "Submit Stats" : "Next"}
      hideFooter={!showFooter}
    >
      {renderStepContent()}
    </WizardLayout>
  )
}

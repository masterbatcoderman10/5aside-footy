"use client"

import { useRouter } from "next/navigation"

import { AdminGuard } from "@/components/templates/role-guards"
import { WizardLayout } from "@/components/templates/wizard-layout"
import { EventStep } from "@/components/organisms/match-wizard/event-step"
import { SetupStep } from "@/components/organisms/match-wizard/setup-step"
import { RosterStep } from "@/components/organisms/match-wizard/roster-step"
import { OutcomeStep } from "@/components/organisms/match-wizard/outcome-step"
import { useMatchWizard } from "@/hooks/use-match-wizard"
import { useToast } from "@/components/organisms/toast-provider"

function getStepTitle(step: number): string {
  switch (step) {
    case 1:
      return "The Event"
    case 2:
      return "The Setup"
    case 3:
      return "The Roster"
    case 4:
      return "The Outcome"
    default:
      return ""
  }
}

function renderStepContent(wizard: ReturnType<typeof useMatchWizard>) {
  switch (wizard.currentStep) {
    case 1:
      return (
        <EventStep
          matchDate={wizard.data.matchDate}
          matchTime={wizard.data.matchTime}
          matchEndTime={wizard.data.matchEndTime}
          venueId={wizard.data.venueId}
          onDateChange={wizard.setMatchDate}
          onTimeChange={wizard.setMatchTime}
          onEndTimeChange={wizard.setMatchEndTime}
          onVenueChange={wizard.setVenueId}
        />
      )
    case 2:
      return (
        <SetupStep
          format={wizard.data.format}
          intensityLevel={wizard.data.intensityLevel}
          oppositionLevel={wizard.data.oppositionLevel}
          onFormatChange={wizard.setFormat}
          onIntensityChange={wizard.setIntensityLevel}
          onOppositionChange={wizard.setOppositionLevel}
        />
      )
    case 3:
      return (
        <RosterStep
          attendingPlayerIds={wizard.data.attendingPlayerIds}
          onTogglePlayer={wizard.togglePlayerAttendance}
          onSelectAll={wizard.selectAllPlayers}
          onClearAll={wizard.clearAllPlayers}
        />
      )
    case 4:
      return (
        <OutcomeStep
          homeScore={wizard.data.homeScore}
          awayScore={wizard.data.awayScore}
          attendingCount={wizard.data.attendingPlayerIds.length}
          onHomeScoreChange={wizard.setHomeScore}
          onAwayScoreChange={wizard.setAwayScore}
        />
      )
    default:
      return null
  }
}

export default function NewMatchPage() {
  const router = useRouter()
  const wizard = useMatchWizard()
  const { showToast } = useToast()

  const handleNext = async () => {
    if (wizard.currentStep === 1 && !wizard.canGoNext) {
      showToast({
        variant: "warning",
        message: "Please select a date and venue before continuing.",
      })
      return
    }

    if (wizard.currentStep === 4) {
      const success = await wizard.submitMatch()
      if (success) {
        showToast({ variant: "success", message: "Match recorded successfully!" })
        router.push("/matches")
      }
    } else {
      wizard.goToNextStep()
    }
  }

  return (
    <AdminGuard>
      <WizardLayout
        currentStep={wizard.currentStep}
        totalSteps={4}
        title={getStepTitle(wizard.currentStep)}
        onNext={handleNext}
        onBack={wizard.goToPrevStep}
        isNextDisabled={wizard.currentStep !== 1 && !wizard.canGoNext}
        isBackDisabled={!wizard.canGoBack}
        isLoading={wizard.isSubmitting}
        nextLabel={wizard.currentStep === 4 ? "Create Match" : "Next"}
      >
        {renderStepContent(wizard)}
      </WizardLayout>
    </AdminGuard>
  )
}

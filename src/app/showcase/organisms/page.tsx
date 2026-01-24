"use client"

import * as React from "react"
import { Typography } from "@/components/atoms"
import { useRouter } from "next/navigation"
import {
  PitchView,
  GoalCardStack,
  RatingCardStack,
  BottomTabBar,
  Sidebar,
  MatchStatsSummary,
  MatchCard,
  CalendarWidget,
  ClaimProfileScreen,
  PlayerAttributesScreen,
  ProfilePictureScreen,
  OnboardingComplete,
  NotchContent,
  DynamicNotch,
} from "@/components/organisms"
import { ActionWidgetTemplate } from "@/components/templates"
import {
  pitchViewPlayers,
  pitchViewStats,
  pitchViewOverflowPlayers,
  pitchViewOverflowStats,
  sampleGoals,
  playersToRate,
  unclaimedPlayers,
  samplePlayerProfile,
  sampleMatch,
  samplePlayerStats,
} from "@/lib/showcase-data/organisms"
import type { PreferredFooting } from "@/components/organisms/player-attributes-screen"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-card/40 p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <Typography variant="h4">{title}</Typography>
        <Typography variant="micro" className="uppercase text-muted-foreground">
          Organism
        </Typography>
      </div>
      {description && (
        <Typography variant="caption" className="mt-1 text-muted-foreground">
          {description}
        </Typography>
      )}
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default function OrganismsShowcasePage() {
  const router = useRouter()

  // PitchView state
  const [selectedPlayerId, setSelectedPlayerId] = React.useState<string | null>(
    null
  )
  const [focusModePlayer, setFocusModePlayer] = React.useState<string | null>(
    "player-3"
  )

  // GoalCardStack handlers
  const handleGoalVote = React.useCallback((goalId: string) => {
    console.log("Voted for goal:", goalId)
  }, [])

  const handleGoalSkip = React.useCallback((goalId: string) => {
    console.log("Skipped goal:", goalId)
  }, [])

  const handleGoalComplete = React.useCallback(() => {
    console.log("Goal voting complete")
  }, [])

  // RatingCardStack handlers
  const handleSubmitRatings = React.useCallback(
    (playerId: string, ratings: Record<string, number>) => {
      console.log("Submitted ratings for", playerId, ratings)
    },
    []
  )

  const handleRatingComplete = React.useCallback(() => {
    console.log("Rating complete")
  }, [])

  // ClaimProfileScreen handlers
  const [selectedUnclaimedPlayer, setSelectedUnclaimedPlayer] =
    React.useState(unclaimedPlayers[0] ?? null)

  // PlayerAttributesScreen handlers
  const [nickname, setNickname] = React.useState("Ahmed")
  const [preferredFooting, setPreferredFooting] =
    React.useState<PreferredFooting | null>("right")
  const [jerseyNumber, setJerseyNumber] = React.useState("10")

  // ProfilePictureScreen handlers
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null)

  const handleFileSelect = React.useCallback((file: File) => {
    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }, [])

  // CalendarWidget handlers
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(
    new Date()
  )

  // MatchStatsSummary handlers
  const handlePlayerApprove = React.useCallback((playerId: string) => {
    console.log("Approving player:", playerId)
  }, [])

  const handlePlayerEdit = React.useCallback((playerId: string) => {
    console.log("Editing player:", playerId)
  }, [])

  const handleAddStats = React.useCallback((playerId: string) => {
    console.log("Adding stats for player:", playerId)
  }, [])

  const handleApproveAll = React.useCallback(() => {
    console.log("Approving all players")
  }, [])

  // DynamicNotch handlers
  const [notchExpanded, setNotchExpanded] = React.useState(false)

  // OnboardingComplete redirect handler (mocked for showcase)
  const handleOnboardingRedirect = React.useCallback(() => {
    console.log("Onboarding complete - would redirect to dashboard")
  }, [])

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Typography variant="h1">Organisms</Typography>
        <Typography variant="body" className="text-muted-foreground">
          Complex components composed of molecules and atoms.
        </Typography>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* PitchView - Default */}
        <Section
          title="PitchView - Default"
          description="Click a player to select for MOTM voting. Click again or empty space to deselect."
        >
          <div className="max-w-sm mx-auto">
            <PitchView
              players={pitchViewPlayers}
              matchStats={pitchViewStats}
              selectedPlayerId={selectedPlayerId}
              onSelectPlayer={setSelectedPlayerId}
              disabledPlayerIds={["player-7"]}
            />
          </div>
        </Section>

        {/* PitchView - Focus Mode */}
        <Section
          title="PitchView - Focus Mode"
          description="Yusuf selected - showing his secondary positions (Left/Right Mid)."
        >
          <div className="max-w-sm mx-auto">
            <PitchView
              players={pitchViewPlayers}
              matchStats={pitchViewStats}
              selectedPlayerId={focusModePlayer}
              onSelectPlayer={setFocusModePlayer}
            />
          </div>
        </Section>

        {/* PitchView - Overflow */}
        <Section
          title="PitchView - Overflow Handling"
          description="6 players in Center Mid - automatically splits into 2 rows."
        >
          <div className="max-w-sm mx-auto">
            <PitchView
              players={pitchViewOverflowPlayers}
              matchStats={pitchViewOverflowStats}
              selectedPlayerId={null}
              onSelectPlayer={() => undefined}
            />
          </div>
        </Section>

        {/* GoalCardStack */}
        <Section
          title="GoalCardStack"
          description="Swipe right to vote, left to skip. Buttons available for accessibility."
        >
          <div className="max-w-sm mx-auto">
            <GoalCardStack
              goals={sampleGoals}
              currentUserId="current-user"
              onVote={handleGoalVote}
              onSkip={handleGoalSkip}
              onComplete={handleGoalComplete}
            />
          </div>
        </Section>

        {/* GoalCardStack - Empty State */}
        <Section
          title="GoalCardStack - Empty State"
          description="When there are no goals to vote on."
        >
          <div className="max-w-sm mx-auto">
            <GoalCardStack
              goals={[]}
              currentUserId="current-user"
              onVote={handleGoalVote}
              onSkip={handleGoalSkip}
              onComplete={handleGoalComplete}
            />
          </div>
        </Section>

        {/* RatingCardStack */}
        <Section
          title="RatingCardStack"
          description="Rate players on 5 categories. Progress shows completion."
        >
          <div className="max-w-sm mx-auto">
            <RatingCardStack
              players={playersToRate}
              currentUserId="player-1"
              onSubmitRatings={handleSubmitRatings}
              onComplete={handleRatingComplete}
            />
          </div>
        </Section>

        {/* CalendarWidget */}
        <Section
          title="CalendarWidget"
          description="Themed calendar for match date selection."
        >
          <div className="max-w-sm mx-auto">
            <CalendarWidget
              selected={selectedDate}
              onSelect={setSelectedDate}
              highlightedDates={[new Date()]}
            />
          </div>
        </Section>

        {/* MatchCard */}
        <Section
          title="MatchCard"
          description="Match summary card with score, venue, and attendance."
        >
          <div className="max-w-sm mx-auto">
            <MatchCard match={sampleMatch} />
          </div>
        </Section>

        {/* MatchStatsSummary */}
        <Section
          title="MatchStatsSummary"
          description="Admin view for approving player stats with approvals count."
        >
          <div className="max-w-2xl mx-auto">
            <MatchStatsSummary
              matchId="match-1"
              matchDate={sampleMatch.date}
              matchScore={{ us: sampleMatch.scoreUs, them: sampleMatch.scoreThem }}
              playerStats={samplePlayerStats}
              onApprove={handlePlayerApprove}
              onEdit={handlePlayerEdit}
              onAddStats={handleAddStats}
              onApproveAll={handleApproveAll}
            />
          </div>
        </Section>

        {/* ClaimProfileScreen */}
        <Section
          title="ClaimProfileScreen"
          description="First onboarding step - search and select your profile."
        >
          <div className="max-w-md mx-auto">
            <ClaimProfileScreen
              players={unclaimedPlayers}
              selectedPlayer={selectedUnclaimedPlayer}
              onSelectPlayer={setSelectedUnclaimedPlayer}
              isLoading={false}
            />
          </div>
        </Section>

        {/* PlayerAttributesScreen */}
        <Section
          title="PlayerAttributesScreen"
          description="Second onboarding step - nickname, footing, jersey number."
        >
          <div className="max-w-md mx-auto">
            <PlayerAttributesScreen
              nickname={nickname}
              preferredFooting={preferredFooting}
              jerseyNumber={jerseyNumber}
              onNicknameChange={setNickname}
              onFootingChange={setPreferredFooting}
              onJerseyNumberChange={setJerseyNumber}
            />
          </div>
        </Section>

        {/* ProfilePictureScreen */}
        <Section
          title="ProfilePictureScreen"
          description="Third onboarding step - upload or skip profile picture."
        >
          <div className="max-w-md mx-auto">
            <ProfilePictureScreen
              playerName="Ahmed Hassan"
              selectedFile={selectedFile}
              previewUrl={previewUrl}
              onFileSelect={handleFileSelect}
              onSkip={() => console.log("Skip picture")}
            />
          </div>
        </Section>

        {/* OnboardingComplete */}
        <Section
          title="OnboardingComplete"
          description="Success screen with confetti and auto-redirect."
        >
          <div className="max-w-md mx-auto">
            <OnboardingComplete
              playerName="Ahmed Hassan"
              playerNickname="Ahmed"
              avatarUrl={null}
              disableAutoRedirect={true}
              onRedirect={handleOnboardingRedirect}
            />
          </div>
        </Section>

        {/* NotchContent */}
        <Section
          title="NotchContent"
          description="Content component for Dynamic Notch with title, subtitle, and action."
        >
          <div className="max-w-sm mx-auto bg-background rounded-2xl p-4">
            <NotchContent
              title="Next Match"
              subtitle="Sunday, 8:00 PM"
              detail="Powerleague - 5-a-side"
              badgeLabel="Pending"
              actionLabel="View Details"
              onAction={() => console.log("View details")}
            />
          </div>
        </Section>

        {/* DynamicNotch */}
        <Section
          title="DynamicNotch"
          description="Expandable floating notch with collapsed/expanded content."
        >
          <div className="min-h-[120px] bg-muted/30 rounded-2xl flex items-center justify-center">
            <DynamicNotch
              isExpanded={notchExpanded}
              onToggle={() => setNotchExpanded(!notchExpanded)}
              collapsedContent={<Typography variant="body">Next Match in 2h</Typography>}
              expandedContent={
                <div className="rounded-xl border border-border bg-card/80 p-4 backdrop-blur-xl">
                  <NotchContent
                    title="Next Match"
                    subtitle="Sunday, 8:00 PM"
                    detail="Powerleague - 5-a-side"
                    badgeLabel="Pending"
                  />
                </div>
              }
            />
          </div>
        </Section>

        {/* ActionWidgetTemplate */}
        <Section
          title="ActionWidgetTemplate"
          description="Desktop action panel combining NotchContent with styled container. (Promoted to Template layer)"
        >
          <div className="max-w-md mx-auto">
            <ActionWidgetTemplate
              title="Next Match"
              subtitle="Sunday, 8:00 PM"
              detail="Powerleague - 5-a-side"
              badgeLabel="Pending"
              actionLabel="View Details"
              onAction={() => console.log("View details")}
            />
          </div>
        </Section>

        {/* BottomTabBar */}
        <Section
          title="BottomTabBar"
          description="Mobile navigation bar with glassmorphic styling."
        >
          <div className="flex items-center justify-center pb-24">
            <BottomTabBar activeKey="matches" />
          </div>
        </Section>

        {/* Sidebar */}
        <Section
          title="Sidebar"
          description="Desktop navigation with admin section support."
        >
          <div className="max-w-sm mx-auto">
            <Sidebar activeKey="matches" showAdminSection={true} />
          </div>
        </Section>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import {
  Activity,
  Calendar,
  Home,
  Users,
} from "@/components/atoms/icons"

import {
  ApprovalStatusPill,
  AvatarPicker,
  Counter,
  ErrorMessage,
  FormField,
  IconRating,
  InlineConfirmation,
  NavItem,
  NotificationBadge,
  PlayerStatRow,
  PositionPill,
  RatingGauge,
  ScoreInput,
  SectionHeader,
  SelectorCell,
  SettingsRow,
  StatDisplay,
  TimeSelector,
  Toast,
  UserBadge,
} from "@/components/molecules"
import { Button, Switch, Typography } from "@/components/atoms"
import { moleculeSamples } from "@/lib/showcase-data/molecules"

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-card/40 p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <Typography variant="h4">{title}</Typography>
        <Typography variant="micro" className="uppercase text-muted-foreground">
          Molecule
        </Typography>
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

export default function MoleculesShowcasePage() {
  const [rating, setRating] = React.useState(3)
  const [score, setScore] = React.useState(0)
  const [time, setTime] = React.useState("20:00")

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Typography variant="h1">Molecules</Typography>
        <Typography variant="body" className="text-muted-foreground">
          Complex components composed of atoms.
        </Typography>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="ApprovalStatusPill">
          <div className="flex flex-wrap gap-2">
            <ApprovalStatusPill approvedCount={0} />
            <ApprovalStatusPill approvedCount={1} />
            <ApprovalStatusPill approvedCount={2} />
          </div>
        </Section>

        <Section title="AvatarPicker">
          <div className="flex gap-4">
            <AvatarPicker
              name="New User"
              onSelect={() => undefined}
            />
            <AvatarPicker
              name="Existing User"
              src={moleculeSamples.players[1]?.src}
              size="lg"
              onSelect={() => undefined}
            />
          </div>
        </Section>

        <Section title="Counter">
          <Counter label="Goals" defaultValue={0} min={0} max={10} />
        </Section>

        <Section title="ErrorMessage">
          <ErrorMessage message="Something went wrong while saving your changes." />
        </Section>

        <Section title="FormField">
          <div className="space-y-4">
            <FormField
              label="Username"
              inputProps={{ placeholder: "Choose a username" }}
            />
            <FormField
              label="Email"
              error="Invalid email address"
              inputProps={{ placeholder: "name@example.com" }}
            />
          </div>
        </Section>

        <Section title="IconRating">
          <IconRating
            value={rating}
            onChange={setRating}
            icon={Activity}
            label="Performance"
          />
        </Section>

        <Section title="InlineConfirmation">
          <div className="flex gap-2">
            <InlineConfirmation
              label="Save Changes"
              onConfirm={async () => await new Promise((r) => setTimeout(r, 1000))}
            />
          </div>
        </Section>

        <Section title="NavItem">
          <div className="space-y-2 w-64">
            <NavItem icon={Home} label="Dashboard" href="#" isActive />
            <NavItem icon={Calendar} label="Schedule" href="#" />
            <NavItem icon={Users} label="Team" href="#" />
          </div>
        </Section>

        <Section title="NotificationBadge">
          <div className="flex gap-4">
            <NotificationBadge count={3} />
            <NotificationBadge count={12} />
            <NotificationBadge count={0} />
          </div>
        </Section>

        <Section title="PlayerStatRow">
          <div className="space-y-2">
            <PlayerStatRow
              playerName={moleculeSamples.players[0]?.name ?? "Player One"}
              avatarSrc={moleculeSamples.players[0]?.src}
              goals={2}
              assists={1}
              positions={["Left Mid", "Center Mid", "Right Mid"]}
              onApprove={() => undefined}
              onEdit={() => undefined}
            />
            <PlayerStatRow
              playerName={moleculeSamples.players[1]?.name ?? "Player Two"}
              avatarSrc={moleculeSamples.players[1]?.src}
              hasSubmitted={false}
              onAddStats={() => undefined}
            />
          </div>
        </Section>

        <Section title="PositionPill">
          <div className="flex gap-2">
            <PositionPill position="GK" />
            <PositionPill position="DEF" />
            <PositionPill position="MID" />
            <PositionPill position="FWD" />
          </div>
        </Section>

        <Section title="RatingGauge">
          <div className="space-y-4">
            <RatingGauge value={4} label="Overall" />
            <RatingGauge value={2} label="Stamina" />
          </div>
        </Section>

        <Section title="ScoreInput">
          <ScoreInput value={score} onChange={setScore} label="Team A" />
        </Section>

        <Section title="SectionHeader">
          <SectionHeader
            title="Match Details"
            subtitle="Manage your upcoming fixture"
            action={
              <Button variant="ghost" size="sm">
                Edit
              </Button>
            }
          />
        </Section>

        <Section title="SelectorCell">
          <div className="grid grid-cols-2 gap-4">
            <SelectorCell
              player={{
                id: moleculeSamples.players[0]?.id ?? "player-1",
                name: moleculeSamples.players[0]?.name ?? "Player One",
                avatarUrl: moleculeSamples.players[0]?.src,
              }}
              stats={{ goals: 2, assists: 1 }}
              selected
            />
            <SelectorCell
              player={{
                id: moleculeSamples.players[1]?.id ?? "player-2",
                name: moleculeSamples.players[1]?.name ?? "Player Two",
                avatarUrl: moleculeSamples.players[1]?.src,
              }}
              stats={{ goals: 0, assists: 2 }}
            />
          </div>
        </Section>

        <Section title="SettingsRow">
          <div className="space-y-2">
            <SettingsRow
              label="Dark Mode"
              action={<Switch defaultChecked />}
            />
            <SettingsRow
              label="Notifications"
              value="Enabled"
              action={<Switch />}
            />
          </div>
        </Section>

        <Section title="StatDisplay">
          <div className="flex gap-8">
            <StatDisplay label="Goals" value="24" icon={Activity} showLabel />
            <StatDisplay label="Assists" value="12" icon={Users} showLabel />
          </div>
        </Section>

        <Section title="TimeSelector">
          <TimeSelector
            value={time}
            onChange={setTime}
          />
        </Section>

        <Section title="Toast">
          <div className="space-y-2">
            <Toast title="Success" message="Changes saved successfully" />
            <Toast
              variant="error"
              title="Error"
              message="Failed to update profile"
            />
          </div>
        </Section>

        <Section title="UserBadge">
          <div className="flex flex-col gap-2">
            <UserBadge
              name={moleculeSamples.players[0]?.name ?? "Player One"}
              src={moleculeSamples.players[0]?.src}
              role="Admin"
              size="sm"
            />
            <UserBadge
              name={moleculeSamples.players[1]?.name ?? "Player Two"}
              src={moleculeSamples.players[1]?.src}
              size="md"
            />
            <UserBadge
              name={moleculeSamples.players[2]?.name ?? "Player Three"}
              src={moleculeSamples.players[2]?.src}
              size="lg"
            />
          </div>
        </Section>
      </div>
    </div>
  )
}

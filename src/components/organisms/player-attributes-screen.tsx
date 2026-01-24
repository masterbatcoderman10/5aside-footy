"use client"

import * as React from "react"
import { FormField } from "@/components/molecules/form-field"
import { Pill } from "@/components/atoms/pill"
import { Typography } from "@/components/atoms/typography"

export type PreferredFooting = "left" | "right" | "both"

interface PlayerAttributesScreenProps {
  nickname: string
  preferredFooting: PreferredFooting | null
  jerseyNumber: string
  onNicknameChange: (value: string) => void
  onFootingChange: (footing: PreferredFooting) => void
  onJerseyNumberChange: (value: string) => void
  nicknameError?: string
  jerseyError?: string
}

const footingOptions: { value: PreferredFooting; label: string }[] = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
  { value: "both", label: "Both" },
]

export function PlayerAttributesScreen({
  nickname,
  preferredFooting,
  jerseyNumber,
  onNicknameChange,
  onFootingChange,
  onJerseyNumberChange,
  nicknameError,
  jerseyError,
}: PlayerAttributesScreenProps) {
  return (
    <div className="flex flex-col gap-6">
      <FormField
        label="Nickname"
        description="This will be your display name"
        required
        error={nicknameError}
        inputProps={{
          value: nickname,
          onChange: (e) => onNicknameChange(e.target.value),
          placeholder: "Enter your nickname",
          maxLength: 100,
        }}
      />

      <div className="flex flex-col gap-2">
        <Typography variant="caption" className="text-foreground">
          Preferred Foot <span className="text-destructive">*</span>
        </Typography>
        <div className="flex gap-2">
          {footingOptions.map((option) => (
            <Pill
              key={option.value}
              label={option.label}
              selected={preferredFooting === option.value}
              onSelectionChange={() => onFootingChange(option.value)}
              className="flex-1"
            />
          ))}
        </div>
      </div>

      <FormField
        label="Jersey Number"
        description="Optional - must be unique (1-99)"
        error={jerseyError}
        inputProps={{
          type: "number",
          value: jerseyNumber,
          onChange: (e) => onJerseyNumberChange(e.target.value),
          placeholder: "e.g. 10",
          min: 1,
          max: 99,
        }}
      />
    </div>
  )
}

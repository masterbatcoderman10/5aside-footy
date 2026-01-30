"use client"

import { FormatSegmentedControl } from "@/components/molecules/format-segmented-control"
import { LabeledSlider, intensityLabels, oppositionLabels } from "@/components/molecules/labeled-slider"
import { Typography } from "@/components/atoms/typography"
import type { MatchFormat } from "@/components/molecules/format-segmented-control"

interface SetupStepProps {
  format: MatchFormat
  intensityLevel: number
  oppositionLevel: number
  onFormatChange: (format: MatchFormat) => void
  onIntensityChange: (level: number) => void
  onOppositionChange: (level: number) => void
}

export function SetupStep({
  format,
  intensityLevel,
  oppositionLevel,
  onFormatChange,
  onIntensityChange,
  onOppositionChange,
}: SetupStepProps) {
  return (
    <div className="space-y-8">
      {/* Format Section */}
      <div className="space-y-3">
        <Typography variant="label">Match Format</Typography>
        <FormatSegmentedControl value={format} onChange={onFormatChange} />
      </div>

      {/* Intensity Section */}
      <div className="space-y-2">
        <LabeledSlider
          value={intensityLevel}
          onChange={onIntensityChange}
          labels={intensityLabels}
          title="Intensity Level"
        />
      </div>

      {/* Opposition Section */}
      <div className="space-y-2">
        <LabeledSlider
          value={oppositionLevel}
          onChange={onOppositionChange}
          labels={oppositionLabels}
          title="Opposition Level"
        />
      </div>
    </div>
  )
}

export type { MatchFormat, SetupStepProps }

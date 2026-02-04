"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Typography } from "@/components/atoms/typography"
import { Textarea } from "@/components/atoms/textarea"
import { PresetPillGroup } from "@/components/molecules/preset-pill-group"
import { FootSelector, type FootOption } from "@/components/molecules/foot-selector"

interface GoalDetailInputProps {
  description: string
  footUsed: FootOption | null
  onDescriptionChange: (desc: string) => void
  onFootChange: (foot: FootOption | null) => void
  error?: string
  className?: string
}

const MIN_DESCRIPTION_LENGTH = 3

/**
 * Complete input for goal description with preset pills and foot selector.
 *
 * Layout:
 * 1. Label: "Describe your best goal"
 * 2. PresetPillGroup (horizontal scroll)
 * 3. Textarea for description
 * 4. FootSelector
 * 5. Error message if validation fails
 *
 * Tapping a preset fills the description (still editable).
 */
export function GoalDetailInput({
  description,
  footUsed,
  onDescriptionChange,
  onFootChange,
  error,
  className,
}: GoalDetailInputProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const [selectedPreset, setSelectedPreset] = React.useState<string | null>(null)

  const handlePresetSelect = (preset: string | null) => {
    setSelectedPreset(preset)
    if (preset) {
      onDescriptionChange(preset)
      // Focus textarea for additional editing
      setTimeout(() => {
        textareaRef.current?.focus()
        // Move cursor to end
        const len = preset.length
        textareaRef.current?.setSelectionRange(len, len)
      }, 100)
    }
  }

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value
    onDescriptionChange(newValue)

    // Clear preset selection if user types something different
    if (selectedPreset && newValue !== selectedPreset) {
      setSelectedPreset(null)
    }
  }

  const hasError = !!error
  const charCount = description.length
  const isValid = charCount >= MIN_DESCRIPTION_LENGTH

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Label */}
      <Typography variant="label" className="text-foreground">
        Describe your best goal
      </Typography>

      {/* Preset Pills */}
      <PresetPillGroup
        selectedPreset={selectedPreset}
        onSelect={handlePresetSelect}
      />

      {/* Description Textarea */}
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={description}
          onChange={handleDescriptionChange}
          placeholder="e.g., Smashed it top bins from 20 yards..."
          error={hasError}
          aria-describedby={hasError ? "goal-description-error" : undefined}
          className={cn(
            "min-h-24 resize-none rounded-xl transition-all duration-200",
            hasError && "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20"
          )}
        />

        {/* Character count indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-2 right-3 pointer-events-none"
        >
          <Typography
            variant="micro"
            className={cn(
              "transition-colors duration-200",
              charCount === 0
                ? "text-muted-foreground/50"
                : isValid
                  ? "text-primary"
                  : "text-muted-foreground"
            )}
          >
            {charCount}/{MIN_DESCRIPTION_LENGTH}+
          </Typography>
        </motion.div>
      </div>

      {/* Foot Selector */}
      <div className="space-y-2">
        <Typography variant="caption" className="text-muted-foreground">
          How did you score it? (optional)
        </Typography>
        <FootSelector value={footUsed} onChange={onFootChange} />
      </div>

      {/* Error Message */}
      <AnimatePresence>
        {hasError && (
          <motion.div
            id="goal-description-error"
            role="alert"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-destructive" />
            <Typography variant="micro" className="text-destructive">
              {error}
            </Typography>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { MIN_DESCRIPTION_LENGTH }
export type { GoalDetailInputProps }

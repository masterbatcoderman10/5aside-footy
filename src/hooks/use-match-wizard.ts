"use client"

import { useState, useCallback, useMemo } from "react"
import { useQueryClient } from "@tanstack/react-query"

type MatchFormat = "5-a-side" | "6-a-side" | "7-a-side"
type WizardStep = 1 | 2 | 3 | 4
type TeamAssignment = "home" | "away"

interface MatchWizardData {
  // Step 1: The Event
  matchDate: Date | null
  matchTime: string | null
  matchEndTime: string | null
  venueId: string | null

  // Step 2: The Setup
  format: MatchFormat
  intensityLevel: number
  oppositionLevel: number

  // Step 3: The Roster
  teamAssignments: Record<string, TeamAssignment>

  // Step 4: The Outcome
  homeScore: number
  awayScore: number
}

interface MatchWizardState {
  currentStep: WizardStep
  data: MatchWizardData
  isSubmitting: boolean
  error: string | null
}

interface CreateMatchRequest {
  match_date: string
  match_time: string
  venue_id: string
  format: MatchFormat
  intensity_level?: number
  opposition_level?: number
  home_score?: number
  away_score?: number
}

interface RecordAttendanceRequest {
  attendance: Array<{
    playerId: string
    team: TeamAssignment
  }>
}

export interface UseMatchWizardReturn {
  // State
  currentStep: number
  data: MatchWizardData
  isSubmitting: boolean
  error: string | null

  // Step validation
  canGoNext: boolean
  canGoBack: boolean

  // Actions
  goToNextStep: () => void
  goToPrevStep: () => void
  resetWizard: () => void

  // Data setters
  setMatchDate: (date: Date | null) => void
  setMatchTime: (time: string | null) => void
  setMatchEndTime: (time: string | null) => void
  setVenueId: (venueId: string | null) => void
  setFormat: (format: MatchFormat) => void
  setIntensityLevel: (level: number) => void
  setOppositionLevel: (level: number) => void
  cyclePlayerTeam: (playerId: string) => void
  selectAllPlayers: (playerIds: string[]) => void
  clearAllPlayers: () => void
  setHomeScore: (score: number) => void
  setAwayScore: (score: number) => void

  // Submission
  submitMatch: () => Promise<boolean>
}

/**
 * Get the nearest hour increment time from current time
 * Returns time in "HH:MM" format
 */
function getNearestHourTime(): string {
  const now = new Date()
  const hasMinutes = now.getMinutes() > 0 || now.getSeconds() > 0 || now.getMilliseconds() > 0
  const rounded = new Date(now)
  if (hasMinutes) {
    rounded.setHours(now.getHours() + 1, 0, 0, 0)
  } else {
    rounded.setMinutes(0, 0, 0)
  }

  const clampedHours = Math.min(rounded.getHours(), 22)
  const hoursStr = clampedHours.toString().padStart(2, "0")
  const minutesStr = "00"

  return `${hoursStr}:${minutesStr}`
}

function addHoursToTime(time: string, hoursToAdd: number): string {
  const [hoursPart, minutesPart] = time.split(":")
  const hours = Number(hoursPart ?? 0)
  const minutes = Number(minutesPart ?? 0)
  const totalMinutes = (hours * 60 + minutes + hoursToAdd * 60) % (24 * 60)
  const finalHours = Math.floor((totalMinutes + 24 * 60) % (24 * 60) / 60)
  const finalMinutes = totalMinutes % 60
  return `${String(finalHours).padStart(2, "0")}:${String(finalMinutes).padStart(2, "0")}`
}

function timeToMinutes(value: string): number | null {
  const [hoursPart, minutesPart] = value.split(":")
  const hours = Number(hoursPart)
  const minutes = Number(minutesPart)
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return null
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null
  return hours * 60 + minutes
}

function isEndTimeValid(start: string, end: string): boolean {
  const startMinutes = timeToMinutes(start)
  const endMinutes = timeToMinutes(end)
  if (startMinutes === null || endMinutes === null) return false
  return endMinutes >= startMinutes + 60
}

/**
 * Format a Date to ISO date string (YYYY-MM-DD)
 */
function formatISODate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

const DEFAULT_START_TIME = getNearestHourTime()
const DEFAULT_END_TIME = addHoursToTime(DEFAULT_START_TIME, 1)

const DEFAULT_STATE: MatchWizardState = {
  currentStep: 1,
  data: {
    matchDate: new Date(),
    matchTime: DEFAULT_START_TIME,
    matchEndTime: DEFAULT_END_TIME,
    venueId: null,
    format: "5-a-side",
    intensityLevel: 3,
    oppositionLevel: 3,
    teamAssignments: {},
    homeScore: 0,
    awayScore: 0,
  },
  isSubmitting: false,
  error: null,
}

export function useMatchWizard(): UseMatchWizardReturn {
  const queryClient = useQueryClient()
  const [state, setState] = useState<MatchWizardState>(DEFAULT_STATE)

  // Validation
  const canGoNext = useMemo(() => {
    switch (state.currentStep) {
      case 1:
        return (
          state.data.matchDate !== null &&
          state.data.matchTime !== null &&
          state.data.matchEndTime !== null &&
          state.data.venueId !== null
        )
      case 2:
        return true // Always true (has defaults)
      case 3:
        return Object.keys(state.data.teamAssignments).length > 0
      case 4:
        return true // Always true (scores default to 0)
      default:
        return false
    }
  }, [state.currentStep, state.data])

  const canGoBack = useMemo(() => state.currentStep > 1, [state.currentStep])

  // Navigation actions
  const goToNextStep = useCallback(() => {
    setState((prev) => {
      if (prev.currentStep >= 4 || !canGoNext) return prev
      return {
        ...prev,
        currentStep: (prev.currentStep + 1) as WizardStep,
      }
    })
  }, [canGoNext])

  const goToPrevStep = useCallback(() => {
    setState((prev) => {
      if (prev.currentStep <= 1 || !canGoBack) return prev
      return {
        ...prev,
        currentStep: (prev.currentStep - 1) as WizardStep,
      }
    })
  }, [canGoBack])

  const resetWizard = useCallback(() => {
    setState(DEFAULT_STATE)
  }, [])

  // Data setters
  const setMatchDate = useCallback((date: Date | null) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, matchDate: date },
    }))
  }, [])

  const setMatchTime = useCallback((time: string | null) => {
    setState((prev) => ({
      ...prev,
      data: (() => {
        if (!time) {
          return { ...prev.data, matchTime: time }
        }

        const nextEndTime = addHoursToTime(time, 1)
        const currentEndTime = prev.data.matchEndTime
        const shouldAdjustEnd =
          !currentEndTime || !isEndTimeValid(time, currentEndTime)

        return {
          ...prev.data,
          matchTime: time,
          matchEndTime: shouldAdjustEnd ? nextEndTime : currentEndTime,
        }
      })(),
    }))
  }, [])

  const setMatchEndTime = useCallback((time: string | null) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, matchEndTime: time },
    }))
  }, [])

  const setVenueId = useCallback((venueId: string | null) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, venueId },
    }))
  }, [])

  const setFormat = useCallback((format: MatchFormat) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, format },
    }))
  }, [])

  const setIntensityLevel = useCallback((level: number) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, intensityLevel: level },
    }))
  }, [])

  const setOppositionLevel = useCallback((level: number) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, oppositionLevel: level },
    }))
  }, [])

  const cyclePlayerTeam = useCallback((playerId: string) => {
    setState((prev) => {
      const currentAssignments = prev.data.teamAssignments
      const currentTeam = currentAssignments[playerId]
      let nextAssignments = { ...currentAssignments }

      if (!currentTeam) {
        nextAssignments[playerId] = "home"
      } else if (currentTeam === "home") {
        nextAssignments[playerId] = "away"
      } else {
        const { [playerId]: removed, ...rest } = currentAssignments
        void removed
        nextAssignments = rest
      }

      return {
        ...prev,
        data: { ...prev.data, teamAssignments: nextAssignments },
      }
    })
  }, [])

  const selectAllPlayers = useCallback((playerIds: string[]) => {
    const assignments = playerIds.reduce<Record<string, TeamAssignment>>(
      (acc, playerId) => {
        acc[playerId] = "home"
        return acc
      },
      {}
    )

    setState((prev) => ({
      ...prev,
      data: { ...prev.data, teamAssignments: assignments },
    }))
  }, [])

  const clearAllPlayers = useCallback(() => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, teamAssignments: {} },
    }))
  }, [])

  const setHomeScore = useCallback((score: number) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, homeScore: score },
    }))
  }, [])

  const setAwayScore = useCallback((score: number) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, awayScore: score },
    }))
  }, [])

  const normalizeTeamAssignments = useCallback(
    (assignments: Record<string, TeamAssignment>) => {
      const entries = Object.entries(assignments)
      if (entries.length === 0) return assignments

      const homeCount = entries.filter(([, team]) => team === "home").length
      const awayCount = entries.filter(([, team]) => team === "away").length

      const shouldSwap =
        awayCount > homeCount ||
        (homeCount === awayCount && homeCount > 0 && Math.random() > 0.5)

      if (!shouldSwap) return assignments

      return entries.reduce<Record<string, TeamAssignment>>((acc, [playerId, team]) => {
        acc[playerId] = team === "home" ? "away" : "home"
        return acc
      }, {})
    },
    []
  )

  // Submission
  const submitMatch = useCallback(async (): Promise<boolean> => {
    if (!state.data.matchDate || !state.data.matchTime || !state.data.venueId) {
      setState((prev) => ({
        ...prev,
        error: "Missing required match data",
      }))
      return false
    }

    setState((prev) => ({ ...prev, isSubmitting: true, error: null }))

    try {
      // Step 1: Create the match
      const createMatchRequest: CreateMatchRequest = {
        match_date: formatISODate(state.data.matchDate),
        match_time: state.data.matchTime,
        venue_id: state.data.venueId,
        format: state.data.format,
        intensity_level: state.data.intensityLevel,
        opposition_level: state.data.oppositionLevel,
        home_score: state.data.homeScore,
        away_score: state.data.awayScore,
      }

      const matchResponse = await fetch("/api/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(createMatchRequest),
      })

      if (!matchResponse.ok) {
        const errorData = await matchResponse.json().catch(() => ({}))
        throw new Error(errorData.error || "Failed to create match")
      }

      const matchData = (await matchResponse.json()) as { data: { id: string } }
      const matchId = matchData.data.id

      // Step 2: Record attendance if there are attending players
      const normalizedAssignments = normalizeTeamAssignments(state.data.teamAssignments)
      const attendanceEntries = Object.entries(normalizedAssignments)

      if (attendanceEntries.length > 0) {
        const attendanceRequest: RecordAttendanceRequest = {
          attendance: attendanceEntries.map(([playerId, team]) => ({
            playerId,
            team,
          })),
        }

        const attendanceResponse = await fetch(
          `/api/matches/${matchId}/attendance`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(attendanceRequest),
          }
        )

        if (!attendanceResponse.ok) {
          const errorData = await attendanceResponse.json().catch(() => ({}))
          throw new Error(errorData.error || "Failed to record attendance")
        }
      }

      await queryClient.invalidateQueries({ queryKey: ["matches"] })
      setState(DEFAULT_STATE)
      return true
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unexpected error occurred"
      setState((prev) => ({
        ...prev,
        isSubmitting: false,
        error: errorMessage,
      }))
      return false
    }
  }, [state.data, queryClient, normalizeTeamAssignments])

  return {
    currentStep: state.currentStep,
    data: state.data,
    isSubmitting: state.isSubmitting,
    error: state.error,
    canGoNext,
    canGoBack,
    goToNextStep,
    goToPrevStep,
    resetWizard,
    setMatchDate,
    setMatchTime,
    setMatchEndTime,
    setVenueId,
    setFormat,
    setIntensityLevel,
    setOppositionLevel,
    cyclePlayerTeam,
    selectAllPlayers,
    clearAllPlayers,
    setHomeScore,
    setAwayScore,
    submitMatch,
  }
}

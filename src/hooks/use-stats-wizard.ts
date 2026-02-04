"use client"

import { useState, useCallback, useMemo } from "react"
import { useQueryClient } from "@tanstack/react-query"

type WizardStep = 1 | 2 | 3 | 4
type FootUsed = "left" | "right" | "header"

interface StatsWizardData {
  // Step 1: Positions
  positions: string[]

  // Step 2: Performance (G/A)
  goals: number
  assists: number

  // Step 3: Best Goal (conditional on goals >= 1)
  selectedBestGoalNumber: number | null
  bestGoalDescription: string
  bestGoalFootUsed: FootUsed | null
}

interface MatchInfo {
  matchId: string
  homeScore: number
  awayScore: number
  matchDate: string
  venue: string
}

interface StatsWizardState {
  currentStep: WizardStep
  data: StatsWizardData
  matchInfo: MatchInfo | null
  isSubmitting: boolean
  isSuccess: boolean
  error: string | null
}

interface SubmitStatsRequest {
  goals: number
  assists: number
  positions: string[]
  bestGoal?: {
    goalNumber: number
    footUsed?: FootUsed
    description: string
  }
}

export interface UseStatsWizardReturn {
  // State
  currentStep: number
  data: StatsWizardData
  matchInfo: MatchInfo | null
  isSubmitting: boolean
  isSuccess: boolean
  error: string | null

  // Validation
  canGoNext: boolean
  canGoBack: boolean
  shouldSkipBestGoal: boolean

  // Computed
  totalSteps: number
  effectiveStep: number // Accounts for step skipping in progress display

  // Actions
  goToNextStep: () => void
  goToPrevStep: () => void
  resetWizard: () => void
  setMatchInfo: (info: MatchInfo) => void

  // Data setters
  togglePosition: (position: string) => void
  clearPositions: () => void
  setGoals: (goals: number) => void
  setAssists: (assists: number) => void
  setBestGoalNumber: (num: number) => void
  setBestGoalDescription: (desc: string) => void
  setBestGoalFootUsed: (foot: FootUsed | null) => void

  // Submission
  submitStats: () => Promise<boolean>
}

const DEFAULT_DATA: StatsWizardData = {
  positions: [],
  goals: 0,
  assists: 0,
  selectedBestGoalNumber: null,
  bestGoalDescription: "",
  bestGoalFootUsed: null,
}

const DEFAULT_STATE: StatsWizardState = {
  currentStep: 1,
  data: DEFAULT_DATA,
  matchInfo: null,
  isSubmitting: false,
  isSuccess: false,
  error: null,
}

export function useStatsWizard(): UseStatsWizardReturn {
  const queryClient = useQueryClient()
  const [state, setState] = useState<StatsWizardState>(DEFAULT_STATE)

  // Whether to skip the Best Goal step (Step 3)
  const shouldSkipBestGoal = useMemo(
    () => state.data.goals === 0,
    [state.data.goals]
  )

  // Total steps: 4 if goals >= 1, otherwise 3 (skip step 3)
  const totalSteps = useMemo(
    () => (shouldSkipBestGoal ? 3 : 4),
    [shouldSkipBestGoal]
  )

  // Effective step for progress display (maps step 4 to 3 when skipping)
  const effectiveStep = useMemo(() => {
    if (shouldSkipBestGoal && state.currentStep === 4) {
      return 3
    }
    return state.currentStep
  }, [shouldSkipBestGoal, state.currentStep])

  // Validation per step
  const canGoNext = useMemo(() => {
    switch (state.currentStep) {
      case 1:
        // Must have at least one position
        return state.data.positions.length >= 1
      case 2:
        // Always valid (0-0 is acceptable)
        return true
      case 3:
        // Description must be at least 3 characters (only if not skipping)
        if (shouldSkipBestGoal) return true
        const hasDescription = state.data.bestGoalDescription.trim().length >= 3
        const needsSelection = state.data.goals > 1
        const hasSelection = state.data.selectedBestGoalNumber !== null
        return hasDescription && (!needsSelection || hasSelection)
      case 4:
        // Summary step - always valid
        return true
      default:
        return false
    }
  }, [state.currentStep, state.data, shouldSkipBestGoal])

  const canGoBack = useMemo(() => state.currentStep > 1, [state.currentStep])

  // Navigation actions
  const goToNextStep = useCallback(() => {
    setState((prev) => {
      if (prev.currentStep >= 4) return prev

      let nextStep = (prev.currentStep + 1) as WizardStep

      // Skip step 3 if goals === 0
      if (nextStep === 3 && prev.data.goals === 0) {
        nextStep = 4
      }

      // Auto-select best goal number if only 1 goal
      let updatedData = prev.data
      if (nextStep === 3 && prev.data.goals === 1 && prev.data.selectedBestGoalNumber === null) {
        updatedData = { ...prev.data, selectedBestGoalNumber: 1 }
      }

      return {
        ...prev,
        currentStep: nextStep,
        data: updatedData,
      }
    })
  }, [])

  const goToPrevStep = useCallback(() => {
    setState((prev) => {
      if (prev.currentStep <= 1) return prev

      let prevStep = (prev.currentStep - 1) as WizardStep

      // Skip step 3 when going back if goals === 0
      if (prevStep === 3 && prev.data.goals === 0) {
        prevStep = 2
      }

      return {
        ...prev,
        currentStep: prevStep,
      }
    })
  }, [])

  const resetWizard = useCallback(() => {
    setState(DEFAULT_STATE)
  }, [])

  const setMatchInfo = useCallback((info: MatchInfo) => {
    setState((prev) => ({
      ...prev,
      matchInfo: info,
    }))
  }, [])

  // Data setters
  const togglePosition = useCallback((position: string) => {
    setState((prev) => {
      const currentPositions = prev.data.positions
      const newPositions = currentPositions.includes(position)
        ? currentPositions.filter((p) => p !== position)
        : [...currentPositions, position]
      return {
        ...prev,
        data: { ...prev.data, positions: newPositions },
      }
    })
  }, [])

  const clearPositions = useCallback(() => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, positions: [] },
    }))
  }, [])

  const setGoals = useCallback((goals: number) => {
    setState((prev) => {
      const clampedGoals = Math.max(0, goals)
      const prevSelected = prev.data.selectedBestGoalNumber
      const resetBestGoal = clampedGoals === 0
      const selectedOutOfRange =
        prevSelected !== null && prevSelected > clampedGoals

      let nextSelected = prevSelected
      let nextDescription = prev.data.bestGoalDescription
      let nextFoot = prev.data.bestGoalFootUsed

      if (resetBestGoal) {
        nextSelected = null
        nextDescription = ""
        nextFoot = null
      } else if (selectedOutOfRange) {
        nextSelected = clampedGoals >= 1 ? clampedGoals : null
        nextDescription = ""
        nextFoot = null
      } else if (clampedGoals === 1 && prevSelected === null) {
        nextSelected = 1
      }

      return {
        ...prev,
        data: {
          ...prev.data,
          goals: clampedGoals,
          selectedBestGoalNumber: nextSelected,
          bestGoalDescription: nextDescription,
          bestGoalFootUsed: nextFoot,
        },
      }
    })
  }, [])

  const setAssists = useCallback((assists: number) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, assists: Math.max(0, assists) },
    }))
  }, [])

  const setBestGoalNumber = useCallback((num: number) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, selectedBestGoalNumber: num },
    }))
  }, [])

  const setBestGoalDescription = useCallback((desc: string) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, bestGoalDescription: desc },
    }))
  }, [])

  const setBestGoalFootUsed = useCallback((foot: FootUsed | null) => {
    setState((prev) => ({
      ...prev,
      data: { ...prev.data, bestGoalFootUsed: foot },
    }))
  }, [])

  // Submission
  const submitStats = useCallback(async (): Promise<boolean> => {
    if (state.isSubmitting) return false
    if (!state.matchInfo) {
      setState((prev) => ({
        ...prev,
        error: "Match information is missing",
      }))
      return false
    }

    if (state.data.goals > 1 && state.data.selectedBestGoalNumber === null) {
      setState((prev) => ({
        ...prev,
        error: "Please select your best goal before submitting.",
      }))
      return false
    }

    if (state.data.goals > 0 && state.data.bestGoalDescription.trim().length < 3) {
      setState((prev) => ({
        ...prev,
        error: "Please describe your best goal (min 3 characters).",
      }))
      return false
    }

    setState((prev) => ({ ...prev, isSubmitting: true, error: null }))

    try {
      const requestBody: SubmitStatsRequest = {
        goals: state.data.goals,
        assists: state.data.assists,
        positions: state.data.positions,
      }

      // Include best goal if goals >= 1
      if (state.data.goals >= 1) {
        const goalNumber =
          state.data.goals === 1 ? 1 : state.data.selectedBestGoalNumber!
        requestBody.bestGoal = {
          goalNumber,
          footUsed: state.data.bestGoalFootUsed || undefined,
          description: state.data.bestGoalDescription.trim(),
        }
      }

      const response = await fetch(
        `/api/matches/${state.matchInfo.matchId}/stats`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        const errorMessage =
          result.error?.message || result.error || "Failed to submit stats"
        throw new Error(errorMessage)
      }

      // Invalidate queries to refresh data
      await queryClient.invalidateQueries({
        queryKey: ["matchStats", state.matchInfo.matchId],
      })

      setState((prev) => ({
        ...prev,
        isSubmitting: false,
        isSuccess: true,
      }))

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
  }, [state.data, state.isSubmitting, state.matchInfo, queryClient])

  return {
    currentStep: state.currentStep,
    data: state.data,
    matchInfo: state.matchInfo,
    isSubmitting: state.isSubmitting,
    isSuccess: state.isSuccess,
    error: state.error,
    canGoNext,
    canGoBack,
    shouldSkipBestGoal,
    totalSteps,
    effectiveStep,
    goToNextStep,
    goToPrevStep,
    resetWizard,
    setMatchInfo,
    togglePosition,
    clearPositions,
    setGoals,
    setAssists,
    setBestGoalNumber,
    setBestGoalDescription,
    setBestGoalFootUsed,
    submitStats,
  }
}

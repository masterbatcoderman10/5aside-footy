/**
 * Shared types for voting-related organisms
 */

export interface PlayerWithPosition {
  id: string
  name: string
  avatarUrl?: string
  positions: string[] // Primary position at [0]
}

export interface MatchStats {
  goals: number
  assists: number
}

export interface GoalEntry {
  id: string
  playerId: string
  playerName: string
  playerAvatarUrl?: string
  description: string
  goalType?: string
  foot?: 'left' | 'right'
}

export interface PlayerToRate {
  id: string
  name: string
  avatarUrl?: string
}

export interface PlayerRatings {
  passing: number
  dribbling: number
  impact: number
  shooting: number
  overall: number
}

export const RATING_CATEGORIES = ['passing', 'dribbling', 'impact', 'shooting', 'overall'] as const

export type RatingCategory = typeof RATING_CATEGORIES[number]

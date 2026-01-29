import type { UserRole } from "@/types/roles"

export type PreferredFooting = "left" | "right" | "both"

export interface RosterPlayer {
  id: string
  name: string
  nickname: string | null
  jerseyNumber: number | null
  preferredFooting: PreferredFooting | null
  profilePicture: string | null
  isArchived: boolean
  claimedUserId: string | null
  claimedRole: UserRole | null
}

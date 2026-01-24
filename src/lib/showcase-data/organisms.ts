import type {
  PlayerWithPosition,
  GoalEntry,
  PlayerToRate,
  MatchStats,
} from "@/types/voting"
import type { UnclaimedPlayer } from "@/hooks/use-unclaimed-players"
import type { PlayerProfile } from "@/hooks/use-player-profile"

// Sample players for PitchView
export const pitchViewPlayers: PlayerWithPosition[] = [
  {
    id: "player-1",
    name: "Ali",
    avatarUrl: "",
    positions: ["Center Forward", "Left Forward"],
  },
  {
    id: "player-2",
    name: "Ahmed",
    avatarUrl: "",
    positions: ["Right Forward"],
  },
  {
    id: "player-3",
    name: "Yusuf",
    avatarUrl: "",
    positions: ["Center Mid", "Left Mid", "Right Mid"],
  },
  {
    id: "player-4",
    name: "Hassan",
    avatarUrl: "",
    positions: ["Left Defense"],
  },
  {
    id: "player-5",
    name: "Omar",
    avatarUrl: "",
    positions: ["Center Defense"],
  },
  {
    id: "player-6",
    name: "Khalid",
    avatarUrl: "",
    positions: ["Right Defense"],
  },
  {
    id: "player-7",
    name: "Saeed",
    avatarUrl: "",
    positions: ["Goalie"],
  },
]

// Sample match stats
export const pitchViewStats: Record<string, MatchStats> = {
  "player-1": { goals: 2, assists: 0 },
  "player-2": { goals: 1, assists: 1 },
  "player-3": { goals: 0, assists: 2 },
  "player-4": { goals: 0, assists: 0 },
  "player-5": { goals: 0, assists: 0 },
  "player-6": { goals: 0, assists: 1 },
  "player-7": { goals: 0, assists: 0 },
}

// Overflow example - 6 players in center mid
export const pitchViewOverflowPlayers: PlayerWithPosition[] = [
  {
    id: "p1",
    name: "Player 1",
    avatarUrl: "",
    positions: ["Center Mid"],
  },
  {
    id: "p2",
    name: "Player 2",
    avatarUrl: "",
    positions: ["Center Mid"],
  },
  {
    id: "p3",
    name: "Player 3",
    avatarUrl: "",
    positions: ["Center Mid"],
  },
  {
    id: "p4",
    name: "Player 4",
    avatarUrl: "",
    positions: ["Center Mid"],
  },
  {
    id: "p5",
    name: "Player 5",
    avatarUrl: "",
    positions: ["Center Mid"],
  },
  {
    id: "p6",
    name: "Player 6",
    avatarUrl: "",
    positions: ["Center Mid"],
  },
]

export const pitchViewOverflowStats: Record<string, MatchStats> = {
  "p1": { goals: 1, assists: 0 },
  "p2": { goals: 0, assists: 1 },
  "p3": { goals: 2, assists: 0 },
  "p4": { goals: 0, assists: 0 },
  "p5": { goals: 0, assists: 2 },
  "p6": { goals: 1, assists: 1 },
}

// Sample goals for GoalCardStack
export const sampleGoals: GoalEntry[] = [
  {
    id: "goal-1",
    playerId: "player-1",
    playerName: "Ali",
    playerAvatarUrl: "",
    description: "Curled it into the top corner from 25 yards out. Keeper had no chance!",
    goalType: "Curler",
    foot: "right",
  },
  {
    id: "goal-2",
    playerId: "player-2",
    playerName: "Ahmed",
    playerAvatarUrl: "",
    description: "Beat three defenders and slotted it home. Pure skill.",
    goalType: "Solo run",
    foot: "left",
  },
  {
    id: "goal-3",
    playerId: "player-3",
    playerName: "Yusuf",
    playerAvatarUrl: "",
    description: "Header from a corner. Perfect timing, powerful connection.",
    goalType: "Header",
  },
  {
    id: "goal-4",
    playerId: "player-1",
    playerName: "Ali",
    playerAvatarUrl: "",
    description: "Tap-in from 2 yards out. Sometimes you just need to be in the right place.",
    goalType: "Tap-in",
    foot: "right",
  },
]

// Sample players for RatingCardStack
export const playersToRate: PlayerToRate[] = [
  {
    id: "player-1",
    name: "Ali",
    avatarUrl: "",
  },
  {
    id: "player-2",
    name: "Ahmed",
    avatarUrl: "",
  },
  {
    id: "player-3",
    name: "Yusuf",
    avatarUrl: "",
  },
  {
    id: "player-4",
    name: "Hassan",
    avatarUrl: "",
  },
  {
    id: "player-5",
    name: "Omar",
    avatarUrl: "",
  },
]

// Sample unclaimed players for ClaimProfileScreen
export const unclaimedPlayers: UnclaimedPlayer[] = [
  {
    id: "player-1",
    name: "Ahmed Hassan",
    nickname: "Ahmed",
    profilePicture: null,
  },
  {
    id: "player-2",
    name: "Mohammed Ali",
    nickname: "Mo",
    profilePicture: null,
  },
  {
    id: "player-3",
    name: "Yusuf Khan",
    nickname: "Yusuf",
    profilePicture: null,
  },
  {
    id: "player-4",
    name: "Omar Farooq",
    nickname: null,
    profilePicture: null,
  },
  {
    id: "player-5",
    name: "Hassan Ahmed",
    nickname: "Hassan",
    profilePicture: null,
  },
]

// Sample player profile for EditProfileModal
export const samplePlayerProfile: PlayerProfile = {
  id: "player-1",
  name: "Ahmed Hassan",
  nickname: "Ahmed",
  preferredFooting: "right",
  jerseyNumber: 10,
  profilePicture: null,
}

// Sample match card data
export const sampleMatch = {
  id: "match-1",
  date: new Date("2024-01-20T20:00:00"),
  venue: "Powerleague",
  scoreUs: 3,
  scoreThem: 2,
  attendanceCount: 6,
  approvalCount: 1,
  isFinalized: false,
}

// Sample player stats for MatchStatsSummary
export const samplePlayerStats = [
  {
    playerId: "player-1",
    name: "Ahmed Hassan",
    avatar: undefined,
    goals: 2,
    assists: 1,
    positions: ["Center Forward"],
    hasSubmitted: true,
    isApproved: false,
  },
  {
    playerId: "player-2",
    name: "Mohammed Ali",
    avatar: undefined,
    goals: 0,
    assists: 2,
    positions: ["Center Mid"],
    hasSubmitted: true,
    isApproved: true,
  },
  {
    playerId: "player-3",
    name: "Yusuf Khan",
    avatar: undefined,
    goals: 1,
    assists: 0,
    positions: ["Left Defense"],
    hasSubmitted: false,
    isApproved: false,
  },
]

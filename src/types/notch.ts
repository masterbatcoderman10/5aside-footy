import type { LucideIcon } from "lucide-react"

/**
 * Action item for the Dynamic Notch content
 * Supports priority ordering (higher = more prominent)
 */
export interface NotchActionItem {
  id: string
  label: string
  icon: LucideIcon
  onClick: () => void
  priority: number
  variant?: "default" | "primary" | "secondary"
  role?: "all" | "admin" | "player"
}

/**
 * Props for extensible notch content
 */
export interface ExtensibleNotchContentProps {
  title: string
  subtitle?: string
  actions: NotchActionItem[]
  className?: string
}

/**
 * Configuration for role-aware notch content
 */
export interface NotchContentConfig {
  adminActions: NotchActionItem[]
  playerActions: NotchActionItem[]
  defaultCollapsedLabel: string
  defaultCollapsedIcon?: LucideIcon
}

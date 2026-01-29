export const USER_ROLES = ["super_admin", "admin", "player"] as const

export type UserRole = (typeof USER_ROLES)[number]

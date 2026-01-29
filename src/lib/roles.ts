import type { UserRole } from "@/types/roles"

type RoleSource = UserRole | { role: UserRole } | null | undefined

function resolveRole(source: RoleSource): UserRole | null {
  if (!source) return null
  if (typeof source === "string") return source
  return source.role
}

export function isAdmin(source: RoleSource): boolean {
  const role = resolveRole(source)
  return role === "admin" || role === "super_admin"
}

export function isSuperAdmin(source: RoleSource): boolean {
  return resolveRole(source) === "super_admin"
}

export function isPlayer(source: RoleSource): boolean {
  return resolveRole(source) === "player"
}

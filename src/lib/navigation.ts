import { CalendarDays, ChartNoAxesColumn, MapPin, PlusCircle, Shield, User, Users } from "lucide-react"
import type { NavigationItem } from "@/types/navigation"
import type { UserRole } from "@/types/roles"

export const NAV_ITEMS: NavigationItem[] = [
  { key: "matches", label: "Matches", href: "/matches", icon: CalendarDays },
  { key: "progress", label: "Progress", href: "/progress", icon: ChartNoAxesColumn },
  { key: "profile", label: "Profile", href: "/profile", icon: User },
]

type AdminNavItem = NavigationItem & { roles: UserRole[] }

const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { key: "record-match", label: "Record Match", href: "/admin/matches/new", icon: PlusCircle, roles: ["admin", "super_admin"] },
  { key: "roster", label: "Roster", href: "/admin/roster", icon: Users, roles: ["admin", "super_admin"] },
  { key: "venues", label: "Venues", href: "/admin/venues", icon: MapPin, roles: ["super_admin"] },
  { key: "roles", label: "Admin Roles", href: "/admin/roles", icon: Shield, roles: ["super_admin"] },
]

export function getAdminNavItems(role: UserRole | null | undefined): NavigationItem[] {
  if (!role) return []
  return ADMIN_NAV_ITEMS.filter((item) => item.roles.includes(role)).map((item) => ({
    key: item.key,
    label: item.label,
    href: item.href,
    icon: item.icon,
  }))
}

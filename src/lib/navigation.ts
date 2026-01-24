import { CalendarDays, ChartNoAxesColumn, User } from "lucide-react"
import type { NavigationItem } from "@/types/navigation"

export const NAV_ITEMS: NavigationItem[] = [
  { key: "matches", label: "Matches", href: "/matches", icon: CalendarDays },
  { key: "progress", label: "Progress", href: "/progress", icon: ChartNoAxesColumn },
  { key: "profile", label: "Profile", href: "/profile", icon: User },
]

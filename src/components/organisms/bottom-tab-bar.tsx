import Link from "next/link"
import { usePathname } from "next/navigation"
import { CalendarDays, ChartNoAxesColumn, User } from "lucide-react"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/atoms/icon"
import { type NavigationItem } from "@/types/navigation"

type TabKey = "matches" | "progress" | "profile"
export type TabItem = NavigationItem<TabKey>

const defaultTabs: TabItem[] = [
  {
    key: "matches",
    label: "Matches",
    href: "/matches",
    icon: CalendarDays,
  },
  {
    key: "progress",
    label: "Progress",
    href: "/progress",
    icon: ChartNoAxesColumn,
  },
  {
    key: "profile",
    label: "Profile",
    href: "/profile",
    icon: User,
  },
]

export type BottomTabBarProps = {
  items?: TabItem[]
  activeKey?: TabItem["key"]
}

export function BottomTabBar({ items = defaultTabs, activeKey }: BottomTabBarProps) {
  const pathname = usePathname()
  const resolvedActiveKey =
    activeKey ??
    items.find((item) => pathname?.startsWith(item.href))?.key ??
    "matches"

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-4 bottom-3 z-40 flex items-center justify-between rounded-2xl border border-teal-100/60 bg-background/80 px-4 py-2 shadow-lg backdrop-blur-xl"
      style={{
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 8px)",
      }}
    >
      {items.map((item) => {
        const isActive = item.key === resolvedActiveKey

        return (
          <Link
            key={item.key}
            href={item.href}
            aria-label={item.label}
            className={cn(
              "relative flex h-12 w-16 items-center justify-center rounded-xl transition-colors",
              isActive ? "text-teal-500" : "text-teal-700/80 hover:text-teal-500",
            )}
          >
            <span className="sr-only">{item.label}</span>
            <Icon icon={item.icon} size="lg" />
            <span
              aria-hidden
              className={cn(
                "absolute -bottom-1 h-1 w-6 rounded-full transition-opacity",
                isActive ? "bg-teal-500 opacity-100" : "bg-teal-100 opacity-0",
              )}
            />
          </Link>
        )
      })}
    </nav>
  )
}

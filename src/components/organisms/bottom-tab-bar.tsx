import { usePathname } from "next/navigation"
import { CalendarDays, ChartNoAxesColumn, User } from "lucide-react"

import { NavItem } from "@/components/molecules/nav-item"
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
      className="fixed inset-x-4 bottom-3 z-40 flex items-center justify-between rounded-2xl border border-border bg-background/80 px-4 py-2 shadow-lg backdrop-blur-xl"
      style={{
        paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 8px)",
      }}
    >
      {items.map((item) => {
        const isActive = item.key === resolvedActiveKey

        return (
          <NavItem
            key={item.key}
            icon={item.icon}
            label={item.label}
            href={item.href}
            isActive={isActive}
            variant="tab"
          />
        )
      })}
    </nav>
  )
}

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CalendarDays, ChartNoAxesColumn, User } from "lucide-react"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/atoms/icon"
import { type NavigationItem } from "@/types/navigation"

type NavKey = "matches" | "progress" | "profile"
export type NavItem = NavigationItem<NavKey>

const defaultItems: NavItem[] = [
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

export type SidebarProps = {
  items?: NavItem[]
  activeKey?: NavItem["key"]
  adminItems?: NavItem[]
  showAdminSection?: boolean
  adminLabel?: string
  className?: string
}

export function Sidebar({
  items = defaultItems,
  activeKey,
  adminItems = [],
  showAdminSection = false,
  adminLabel = "Admin",
  className,
}: SidebarProps) {
  const pathname = usePathname()
  const resolvedActiveKey =
    activeKey ??
    items.find((item) => pathname?.startsWith(item.href))?.key ??
    "matches"

  return (
    <aside
      className={cn(
        "flex h-screen w-64 flex-col border-r border-sidebar-border bg-sidebar px-4 py-6",
        className,
      )}
    >
      <div className="mb-8 flex items-center gap-3 text-lg font-semibold text-sidebar-foreground">
        <div className="h-9 w-9 rounded-xl bg-teal-500/20" aria-hidden />
        5Aside Footy
      </div>
      <nav aria-label="Primary" className="flex flex-col gap-2">
        {items.map((item) => {
          const isActive = item.key === resolvedActiveKey

          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground",
              )}
            >
              <Icon icon={item.icon} size="md" />
              {item.label}
            </Link>
          )
        })}
      </nav>
      {showAdminSection && adminItems.length > 0 && (
        <div className="mt-8">
          <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wide text-sidebar-foreground/60">
            {adminLabel}
          </div>
          <nav aria-label="Admin" className="flex flex-col gap-2">
            {adminItems.map((item) => {
              const isActive = pathname?.startsWith(item.href)

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground",
                  )}
                >
                  <Icon icon={item.icon} size="md" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      )}
    </aside>
  )
}

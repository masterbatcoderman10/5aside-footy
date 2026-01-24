import { usePathname } from "next/navigation"
import { CalendarDays, ChartNoAxesColumn, User } from "lucide-react"

import { cn } from "@/lib/utils"
import { Typography } from "@/components/atoms/typography"
import { NavItem } from "@/components/molecules/nav-item"
import { type NavigationItem } from "@/types/navigation"

type NavKey = "matches" | "progress" | "profile"
export type SidebarNavItem = NavigationItem<NavKey>

const defaultItems: SidebarNavItem[] = [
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
  items?: SidebarNavItem[]
  activeKey?: SidebarNavItem["key"]
  adminItems?: SidebarNavItem[]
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
      <div className="mb-8 flex items-center gap-3 text-sidebar-foreground">
        <div className="h-9 w-9 rounded-xl bg-primary/20" aria-hidden />
        <Typography variant="h3">5Aside Footy</Typography>
      </div>
      <nav aria-label="Primary" className="flex flex-col gap-2">
        {items.map((item) => {
          const isActive = item.key === resolvedActiveKey

          return (
            <NavItem
              key={item.key}
              icon={item.icon}
              label={item.label}
              href={item.href}
              isActive={isActive}
              variant="sidebar"
            />
          )
        })}
      </nav>
      {showAdminSection && adminItems.length > 0 && (
        <div className="mt-8">
          <div className="mb-2 px-2">
            <Typography
              variant="micro"
              className="uppercase tracking-wide text-sidebar-foreground/60"
            >
              {adminLabel}
            </Typography>
          </div>
          <nav aria-label="Admin" className="flex flex-col gap-2">
            {adminItems.map((item) => {
              const isActive = pathname?.startsWith(item.href)

              return (
                <NavItem
                  key={item.key}
                  icon={item.icon}
                  label={item.label}
                  href={item.href}
                  isActive={!!isActive}
                  variant="sidebar"
                />
              )
            })}
          </nav>
        </div>
      )}
    </aside>
  )
}

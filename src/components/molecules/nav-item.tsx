"use client"

import Link from "next/link"
import { type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"

export type NavItemVariant = "sidebar" | "tab"

export interface NavItemProps {
  /** The Lucide icon to display */
  icon: LucideIcon
  /** The label text for the navigation item */
  label: string
  /** The href/route for the navigation item */
  href: string
  /** Whether this item is currently active */
  isActive?: boolean
  /** Visual variant: "sidebar" shows icon + label, "tab" shows icon only with sr-only label */
  variant?: NavItemVariant
  /** Additional class names */
  className?: string
}

export function NavItem({
  icon,
  label,
  href,
  isActive = false,
  variant = "sidebar",
  className,
}: NavItemProps) {
  if (variant === "tab") {
    return (
      <Link
        href={href}
        aria-label={label}
        className={cn(
          "relative flex h-12 w-16 items-center justify-center rounded-xl transition-colors",
          isActive
            ? "text-primary"
            : "text-muted-foreground hover:text-primary",
          className,
        )}
      >
        <span className="sr-only">{label}</span>
        <Icon icon={icon} size="lg" />
        <span
          aria-hidden
          className={cn(
            "absolute -bottom-1 h-1 w-6 rounded-full transition-opacity",
            isActive ? "bg-primary opacity-100" : "bg-muted opacity-0",
          )}
        />
      </Link>
    )
  }

  // Default: sidebar variant
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2 transition-colors",
        isActive
          ? "bg-sidebar-accent text-sidebar-foreground"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent/70 hover:text-sidebar-foreground",
        className,
      )}
    >
      <Icon icon={icon} size="md" />
      <Typography variant="label" as="span" className="font-medium">
        {label}
      </Typography>
    </Link>
  )
}

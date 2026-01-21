import { type LucideIcon } from "lucide-react"

export type NavigationItem<Key extends string = string> = {
  key: Key
  label: string
  href: string
  icon: LucideIcon
}

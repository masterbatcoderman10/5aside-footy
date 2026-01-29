import * as React from "react"

import {
  Tabs as ShadcnTabs,
  TabsContent as ShadcnTabsContent,
  TabsList as ShadcnTabsList,
  TabsTrigger as ShadcnTabsTrigger,
  tabsListVariants as shadcnTabsListVariants,
} from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type TabsProps = React.ComponentProps<typeof ShadcnTabs>
type TabsListProps = React.ComponentProps<typeof ShadcnTabsList> & {
  fullWidth?: boolean
}
type TabsTriggerProps = React.ComponentProps<typeof ShadcnTabsTrigger>
type TabsContentProps = React.ComponentProps<typeof ShadcnTabsContent> & {
  withSpacing?: boolean
}

function Tabs({ className, ...props }: TabsProps) {
  return <ShadcnTabs className={cn("w-full", className)} {...props} />
}

function TabsList({
  className,
  fullWidth = true,
  ...props
}: TabsListProps) {
  return (
    <ShadcnTabsList
      className={cn(fullWidth && "w-full", className)}
      {...props}
    />
  )
}

function TabsTrigger(props: TabsTriggerProps) {
  return <ShadcnTabsTrigger {...props} />
}

function TabsContent({
  className,
  withSpacing = true,
  ...props
}: TabsContentProps) {
  return (
    <ShadcnTabsContent
      className={cn(withSpacing && "pt-4", className)}
      {...props}
    />
  )
}

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  shadcnTabsListVariants as tabsListVariants,
}

"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { AnimatePresence, motion } from "framer-motion"

type DynamicNotchProps = {
  isExpanded?: boolean
  onToggle?: () => void
  collapsedContent: React.ReactNode
  expandedContent?: React.ReactNode
  className?: string
}

export function DynamicNotch({
  isExpanded = false,
  onToggle,
  collapsedContent,
  expandedContent,
  className,
}: DynamicNotchProps) {
  const contentId = React.useId()

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-20 z-50 flex items-end justify-center px-4",
        className,
      )}
    >
      <div className="flex w-full max-w-md flex-col items-center gap-3">
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={contentId}
          onClick={onToggle}
          className={cn(
            "flex items-center gap-2 rounded-full border border-teal-100/70 bg-teal-50/90 px-4 py-2 text-sm font-medium text-teal-900 shadow-md backdrop-blur-xl transition-colors",
            isExpanded ? "bg-teal-100/90" : "hover:bg-teal-100/80",
          )}
        >
          {collapsedContent}
        </button>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              id={contentId}
              initial={{ height: 0, opacity: 0, scale: 0.98 }}
              animate={{ height: "auto", opacity: 1, scale: 1 }}
              exit={{ height: 0, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full overflow-hidden rounded-2xl border border-teal-100/60 bg-teal-50/95 shadow-xl backdrop-blur-xl"
            >
              <div className="p-4">{expandedContent}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

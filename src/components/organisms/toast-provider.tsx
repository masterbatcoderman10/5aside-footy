"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import type { LucideIcon } from "lucide-react"

import { Toast, type ToastProps } from "@/components/molecules/toast"

type ToastVariant = NonNullable<ToastProps["variant"]>

interface ToastOptions {
  title?: string
  message: string
  variant?: ToastVariant
  duration?: number
  icon?: LucideIcon
}

interface ToastItem extends ToastOptions {
  id: string
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void
  dismissToast: () => void
}

const ToastContext = React.createContext<ToastContextValue | undefined>(undefined)

const EXIT_DURATION_MS = 150

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPrefersReducedMotion(mediaQuery.matches)
    update()
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", update)
      return () => mediaQuery.removeEventListener("change", update)
    }
    mediaQuery.addListener(update)
    return () => mediaQuery.removeListener(update)
  }, [])

  return prefersReducedMotion
}

function ToastProvider({ children }: { children: React.ReactNode }) {
  const [queue, setQueue] = React.useState<ToastItem[]>([])
  const [state, setState] = React.useState<"enter" | "exit">("enter")
  const [mounted, setMounted] = React.useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  React.useEffect(() => setMounted(true), [])

  const dismissToast = React.useCallback(() => {
    if (!queue.length) return
    const exitDelay = prefersReducedMotion ? 0 : EXIT_DURATION_MS
    setState("exit")
    window.setTimeout(() => {
      setQueue((prev) => prev.slice(1))
      setState("enter")
    }, exitDelay)
  }, [prefersReducedMotion, queue.length])

  const showToast = React.useCallback((options: ToastOptions) => {
    setQueue((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        ...options,
      },
    ])
  }, [])

  const currentToast = queue[0]

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      {mounted && currentToast
        ? createPortal(
            <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
              <div className="pointer-events-auto">
                <Toast
                  variant={currentToast.variant}
                  title={currentToast.title}
                  message={currentToast.message}
                  icon={currentToast.icon}
                  duration={currentToast.duration}
                  autoDismiss
                  state={state}
                  onDismiss={dismissToast}
                />
              </div>
            </div>,
            document.body
          )
        : null}
    </ToastContext.Provider>
  )
}

function useToast() {
  const context = React.useContext(ToastContext)
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider")
  }
  return context
}

export { ToastProvider, useToast }

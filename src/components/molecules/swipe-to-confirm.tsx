"use client"

import * as React from "react"
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion"
import { ArrowRight, Check, Loader2 } from "@/components/atoms/icons"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"

interface SwipeToConfirmProps {
  /** Callback when swipe threshold is reached */
  onConfirm: () => void
  /** Shows loading spinner on thumb */
  isLoading?: boolean
  /** Shows success checkmark with bounce animation */
  isSuccess?: boolean
  /** Label text displayed in the track */
  label?: string
  className?: string
}

const TRACK_PADDING = 4
const THUMB_SIZE = 48
const CONFIRM_THRESHOLD = 0.8

/**
 * Swipeable submit button to prevent accidental submission.
 * Drag the thumb right to confirm - provides tactile feedback.
 */
function SwipeToConfirm({
  onConfirm,
  isLoading = false,
  isSuccess = false,
  label = "Swipe to submit",
  className,
}: SwipeToConfirmProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [trackWidth, setTrackWidth] = React.useState(0)
  const x = useMotionValue(0)

  // Calculate available drag distance
  const maxDrag = Math.max(
    trackWidth - THUMB_SIZE - TRACK_PADDING * 2,
    0
  )

  // Transform x position to fill progress (0 to 1)
  const fillProgress = useTransform(x, [0, maxDrag], [0, 1])

  // Track fill width
  const fillWidth = useTransform(fillProgress, (progress) => {
    return `${Math.min(progress * 100 + 15, 100)}%`
  })

  // Label opacity (fades as thumb moves)
  const labelOpacity = useTransform(fillProgress, [0, 0.3], [1, 0])

  // Arrow pulses when idle
  const [isPulsing, setIsPulsing] = React.useState(true)

  // Measure container width on mount and resize
  React.useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setTrackWidth(containerRef.current.offsetWidth)
      }
    }

    updateWidth()
    window.addEventListener("resize", updateWidth)
    return () => window.removeEventListener("resize", updateWidth)
  }, [])

  const handleDragStart = React.useCallback(() => {
    setIsPulsing(false)
  }, [])

  const handleDrag = React.useCallback(() => {
    // Could add haptic feedback here in the future
  }, [])

  const handleDragEnd = React.useCallback(
    () => {
      const progress = x.get() / maxDrag

      if (progress >= CONFIRM_THRESHOLD) {
        // Snap to end and trigger confirm
        animate(x, maxDrag, {
          type: "spring",
          stiffness: 400,
          damping: 30,
        })
        onConfirm()
      } else {
        // Spring back to start
        animate(x, 0, {
          type: "spring",
          stiffness: 500,
          damping: 30,
        })
        setIsPulsing(true)
      }
    },
    [maxDrag, onConfirm, x]
  )

  // Disable interaction when loading or success
  const isDisabled = isLoading || isSuccess

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-14 rounded-full overflow-hidden",
        "bg-muted border-2 border-border",
        "shadow-inner focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        isDisabled && "cursor-not-allowed",
        className
      )}
      role="button"
      aria-label={label}
      aria-disabled={isDisabled}
      tabIndex={isDisabled ? -1 : 0}
      onKeyDown={(event) => {
        if (isDisabled) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          setIsPulsing(false)
          animate(x, maxDrag, {
            type: "spring",
            stiffness: 400,
            damping: 30,
          })
          onConfirm()
        }
      }}
    >
      <div className="relative flex h-full w-full items-center px-1">
        {/* Track fill that follows thumb */}
        <motion.div
          className="absolute inset-y-1 left-1 rounded-full bg-gradient-to-r from-primary/20 via-primary/30 to-primary/40"
          style={{ width: fillWidth }}
          aria-hidden="true"
        />

        {/* Shimmer effect on track when idle */}
        {!isDisabled && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent pointer-events-none"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          />
        )}

        {/* Thumb + Label layout */}
        <div className="relative z-10 flex w-full items-center">
          <motion.div
            className={cn(
              "relative w-12 h-12 rounded-full",
              "bg-gradient-to-br from-primary to-primary/80",
              "shadow-lg shadow-primary/25",
              "flex items-center justify-center",
              "cursor-grab active:cursor-grabbing",
              isDisabled && "cursor-not-allowed"
            )}
            style={{ x }}
            drag={isDisabled ? false : "x"}
            dragConstraints={{ left: 0, right: maxDrag }}
            dragElastic={0.05}
            dragMomentum={false}
            onDragStart={handleDragStart}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            whileTap={isDisabled ? undefined : { scale: 0.95 }}
          >
            {isLoading ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <Icon icon={Loader2} size="md" className="animate-spin text-primary-foreground" />
              </motion.div>
            ) : isSuccess ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.3, 1] }}
                transition={{
                  duration: 0.4,
                  times: [0, 0.6, 1],
                  ease: "easeOut",
                }}
              >
                <Icon icon={Check} size="md" className="text-primary-foreground" />
              </motion.div>
            ) : (
              <motion.div
                animate={
                  isPulsing
                    ? {
                        x: [0, 4, 0],
                      }
                    : { x: 0 }
                }
                transition={{
                  duration: 1,
                  repeat: isPulsing ? Infinity : 0,
                  repeatType: "loop",
                  ease: "easeInOut",
                }}
              >
                <Icon icon={ArrowRight} size="md" className="text-primary-foreground" />
              </motion.div>
            )}
          </motion.div>

          <div className="flex-1 flex items-center justify-center pointer-events-none">
            <motion.div style={{ opacity: labelOpacity }} aria-hidden="true">
              <Typography
                variant="caption"
                className="text-muted-foreground font-medium tracking-wide uppercase text-xs"
              >
                {label}
              </Typography>
            </motion.div>
          </div>

          <div className="w-12 h-12 flex-shrink-0" aria-hidden="true" />
        </div>

        {/* Success ripple effect */}
        {isSuccess && (
          <motion.div
            className="absolute inset-0 rounded-full bg-primary/20"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  )
}

export { SwipeToConfirm }
export type { SwipeToConfirmProps }

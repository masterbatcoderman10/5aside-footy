"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Minus, Plus } from "@/components/atoms/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"

interface AnimatedCounterProps {
  /** Current counter value */
  value: number
  /** Callback when value changes */
  onChange: (value: number) => void
  /** Minimum allowed value */
  min?: number
  /** Maximum allowed value */
  max?: number
  /** Label displayed above the counter */
  label: string
  /** Size variant */
  size?: "md" | "lg"
  /** Whether to show +/- buttons */
  showButtons?: boolean
  /** Additional class names */
  className?: string
}

/**
 * Large animated counter with slot-machine flip animation.
 * Used for entering goals/assists in the stats wizard.
 */
export function AnimatedCounter({
  value,
  onChange,
  min = 0,
  max = 99,
  label,
  size = "lg",
  showButtons = true,
  className,
}: AnimatedCounterProps) {
  const [direction, setDirection] = React.useState<"up" | "down">("up")
  const prevValueRef = React.useRef(value)

  // Track direction for animation
  React.useEffect(() => {
    if (value > prevValueRef.current) {
      setDirection("up")
    } else if (value < prevValueRef.current) {
      setDirection("down")
    }
    prevValueRef.current = value
  }, [value])

  const increment = () => {
    if (value < max) {
      onChange(value + 1)
    }
  }

  const decrement = () => {
    if (value > min) {
      onChange(value - 1)
    }
  }

  const sizeClasses = {
    md: {
      number: "text-5xl",
      button: "h-10 w-10",
      container: "gap-4",
    },
    lg: {
      number: "text-7xl",
      button: "h-14 w-14",
      container: "gap-6",
    },
  }

  const styles = sizeClasses[size]

  // Spring animation config for slot-machine effect
  const springConfig = {
    type: "spring" as const,
    stiffness: 300,
    damping: 25,
  }

  // Animation variants for the flip effect
  const variants = {
    enter: (dir: "up" | "down") => ({
      y: dir === "up" ? 40 : -40,
      opacity: 0,
      scale: 0.8,
      rotateX: dir === "up" ? -45 : 45,
    }),
    center: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
    },
    exit: (dir: "up" | "down") => ({
      y: dir === "up" ? -40 : 40,
      opacity: 0,
      scale: 0.8,
      rotateX: dir === "up" ? 45 : -45,
    }),
  }

  return (
    <div className={cn("flex flex-col items-center", styles.container, className)}>
      {/* Label */}
      <Typography
        variant="caption"
        className="text-sm uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </Typography>

      {/* Counter display with buttons */}
      <div className={cn("flex items-center", styles.container)}>
        {/* Decrement button */}
        {showButtons && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, ...springConfig }}
          >
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={decrement}
              disabled={value <= min}
              aria-label={`Decrease ${label}`}
              className={cn(
                styles.button,
                "rounded-full border-2 border-border/50 bg-background/50",
                "transition-all duration-150",
                "hover:border-primary/50 hover:bg-primary/10",
                "active:scale-95 active:bg-primary/20",
                "disabled:opacity-30 disabled:hover:border-border/50 disabled:hover:bg-background/50"
              )}
            >
              <Icon icon={Minus} size={size === "lg" ? "lg" : "md"} />
            </Button>
          </motion.div>
        )}

        {/* Animated number display */}
        <div
          className="relative flex flex-1 items-center justify-center overflow-hidden min-h-0"
          style={{
            perspective: "200px",
            minWidth: size === "lg" ? "120px" : "80px",
            maxHeight: size === "lg" ? "100px" : "70px",
          }}
        >
          <AnimatePresence mode="popLayout" custom={direction}>
            <motion.div
              key={value}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={springConfig}
              className={cn(
                styles.number,
                "font-bold tabular-nums text-primary",
                "drop-shadow-[0_0_18px_hsl(var(--primary)/0.35)]"
              )}
              style={{ transformStyle: "preserve-3d" }}
            >
              {value}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Increment button */}
        {showButtons && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, ...springConfig }}
          >
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={increment}
              disabled={value >= max}
              aria-label={`Increase ${label}`}
              className={cn(
                styles.button,
                "rounded-full border-2 border-border/50 bg-background/50",
                "transition-all duration-150",
                "hover:border-primary/50 hover:bg-primary/10",
                "active:scale-95 active:bg-primary/20",
                "disabled:opacity-30 disabled:hover:border-border/50 disabled:hover:bg-background/50"
              )}
            >
              <Icon icon={Plus} size={size === "lg" ? "lg" : "md"} />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

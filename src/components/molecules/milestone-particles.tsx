"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"

import { cn } from "@/lib/utils"

interface MilestoneParticlesProps {
  /** Trigger particle burst when true */
  trigger: boolean
  /** Milestone level: 1=hat-trick(3), 2=double(6), 3=triple(9+) */
  level: 1 | 2 | 3
  /** Callback when animation completes */
  onComplete: () => void
  /** Additional class names */
  className?: string
}

interface ParticleConfig {
  count: number
  spreadDeg: number
  distance: number
  colors: string[]
}

const levelConfigs: Record<1 | 2 | 3, ParticleConfig> = {
  1: {
    count: 8,
    spreadDeg: 60,
    distance: 50,
    colors: ["#f19141", "#fad5ac", "#f6b878"],
  },
  2: {
    count: 12,
    spreadDeg: 90,
    distance: 70,
    colors: ["#ed7520", "#f19141", "#fad5ac", "#f6b878"],
  },
  3: {
    count: 16,
    spreadDeg: 120,
    distance: 90,
    colors: ["#de5a16", "#ed7520", "#f19141", "#fad5ac"],
  },
}

/**
 * Particle burst effect for goal milestones (hat-trick, double, triple).
 * Particles burst outward from center with staggered timing.
 */
export function MilestoneParticles({
  trigger,
  level,
  onComplete,
  className,
}: MilestoneParticlesProps) {
  const [isActive, setIsActive] = React.useState(false)
  const [animationId, setAnimationId] = React.useState(0)

  // Handle trigger
  React.useEffect(() => {
    if (trigger && !isActive) {
      setIsActive(true)
      setAnimationId((prev) => prev + 1)
    }
  }, [trigger, isActive])

  const handleAnimationComplete = () => {
    setIsActive(false)
    onComplete()
  }

  const config = levelConfigs[level]
  const particles = React.useMemo(() => {
    const result: { id: number; angle: number; color: string; delay: number }[] = []
    const startAngle = -90 - config.spreadDeg / 2 // Start from top, centered
    const angleStep = config.spreadDeg / (config.count - 1)

    for (let i = 0; i < config.count; i++) {
      result.push({
        id: i,
        angle: startAngle + i * angleStep,
        color: config.colors[i % config.colors.length],
        delay: i * 0.02, // Staggered delay
      })
    }
    return result
  }, [config])

  return (
    <div className={cn("absolute inset-0 pointer-events-none overflow-hidden", className)}>
      <AnimatePresence>
        {isActive && (
          <div className="absolute inset-0 flex items-center justify-center">
            {particles.map((particle, index) => {
              const radians = (particle.angle * Math.PI) / 180
              const targetX = Math.cos(radians) * config.distance
              const targetY = Math.sin(radians) * config.distance

              return (
                <motion.div
                  key={`particle-${animationId}-${particle.id}`}
                  className="absolute"
                  initial={{
                    x: 0,
                    y: 0,
                    scale: 0,
                    opacity: 1,
                  }}
                  animate={{
                    x: targetX,
                    y: targetY,
                    scale: [0, 1.2, 0.8],
                    opacity: [1, 1, 0],
                  }}
                  transition={{
                    duration: 0.6,
                    delay: particle.delay,
                    ease: "easeOut",
                  }}
                  onAnimationComplete={
                    index === particles.length - 1 ? handleAnimationComplete : undefined
                  }
                >
                  {/* Star-shaped particle */}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill={particle.color}
                  >
                    <polygon
                      points="6,0 7.5,4.5 12,4.5 8.5,7.5 10,12 6,9 2,12 3.5,7.5 0,4.5 4.5,4.5"
                    />
                  </svg>
                </motion.div>
              )
            })}

            {/* Central glow burst */}
            <motion.div
              key={`glow-${animationId}`}
              className="absolute rounded-full"
              style={{
                background: `radial-gradient(circle, ${config.colors[0]}40 0%, transparent 70%)`,
              }}
              initial={{
                width: 0,
                height: 0,
                opacity: 0,
              }}
              animate={{
                width: [0, config.distance * 2.5, config.distance * 3],
                height: [0, config.distance * 2.5, config.distance * 3],
                opacity: [0, 0.6, 0],
              }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

export type { MilestoneParticlesProps }

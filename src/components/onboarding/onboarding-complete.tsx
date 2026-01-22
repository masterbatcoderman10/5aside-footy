"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import confetti from "canvas-confetti"
import { motion } from "framer-motion"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Typography } from "@/components/atoms/typography"

interface OnboardingCompleteProps {
  playerName: string
  playerNickname?: string
  avatarUrl?: string | null
}

export function OnboardingComplete({
  playerName,
  playerNickname,
  avatarUrl,
}: OnboardingCompleteProps) {
  const router = useRouter()
  const [countdown, setCountdown] = React.useState(3)

  React.useEffect(() => {
    // Fire confetti on mount
    const colors = ["#14b8a6", "#2dd4bf", "#99f6e4", "#f0fdfa"]

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    })

    // Fire again from the sides
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      })
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      })
    }, 250)
  }, [])

  React.useEffect(() => {
    // Countdown and redirect
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          router.push("/dashboard")
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [router])

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.3 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-500"
      >
        <motion.svg
          viewBox="0 0 24 24"
          className="h-10 w-10 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.path
            d="M5 13l4 4L19 7"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          />
        </motion.svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col items-center gap-4"
      >
        <Typography variant="h1" className="text-teal-950">
          Welcome to the team!
        </Typography>

        <AvatarImage
          src={avatarUrl}
          name={playerName}
          size="lg"
          className="h-20 w-20"
        />

        <Typography variant="body" className="font-medium">
          {playerNickname || playerName}
        </Typography>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <Typography variant="caption" className="text-muted-foreground">
          Redirecting to dashboard in {countdown}...
        </Typography>
      </motion.div>
    </div>
  )
}

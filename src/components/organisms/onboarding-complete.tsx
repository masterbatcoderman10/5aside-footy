"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import confetti from "canvas-confetti"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"

interface OnboardingCompleteProps {
  playerName: string
  playerNickname?: string
  avatarUrl?: string | null
  disableAutoRedirect?: boolean
  onRedirect?: () => void
}

export function OnboardingComplete({
  playerName,
  playerNickname,
  avatarUrl,
  disableAutoRedirect = false,
  onRedirect,
}: OnboardingCompleteProps) {
  const router = useRouter()
  const [countdown, setCountdown] = React.useState(3)

  const handleRedirect = React.useCallback(() => {
    if (disableAutoRedirect) {
      onRedirect?.()
    } else {
      router.push("/dashboard")
    }
  }, [disableAutoRedirect, onRedirect, router])

  React.useEffect(() => {
    const colors = ["#14b8a6", "#2dd4bf", "#99f6e4", "#f0fdfa"]

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors,
    })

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
    if (disableAutoRedirect) return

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
  }, [router, disableAutoRedirect])

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.3 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-primary"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Icon icon={Check} size="lg" className="text-primary-foreground" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col items-center gap-4"
      >
        <Typography variant="h1" className="text-foreground">
          Welcome to team!
        </Typography>

        <AvatarImage
          src={avatarUrl || undefined}
          name={playerName}
          size="lg"
          className="h-20 w-20"
        />

        <Typography variant="body" className="font-medium">
          {playerNickname || playerName}
        </Typography>
      </motion.div>

      {!disableAutoRedirect && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Typography variant="caption" className="text-muted-foreground">
            Redirecting to dashboard in {countdown}...
          </Typography>
        </motion.div>
      )}
      {disableAutoRedirect && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Typography variant="caption" className="text-muted-foreground">
            Ready to proceed!
          </Typography>
        </motion.div>
      )}
    </div>
  )
}

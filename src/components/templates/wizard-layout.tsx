"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { ProgressBar } from "@/components/atoms/progress-bar"
import { Typography } from "@/components/atoms/typography"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, Loader2 } from "@/components/atoms/icons"

interface WizardLayoutProps {
  currentStep: number
  totalSteps: number
  title: string
  description?: string
  children: React.ReactNode
  onNext?: () => void
  onBack?: () => void
  isNextDisabled?: boolean
  isBackDisabled?: boolean
  nextLabel?: string
  backLabel?: string
  isLoading?: boolean
  showProgress?: boolean
  hideFooter?: boolean
  className?: string
}

export function WizardLayout({
  currentStep,
  totalSteps,
  title,
  description,
  children,
  onNext,
  onBack,
  isNextDisabled = false,
  isBackDisabled = false,
  nextLabel = "Next",
  backLabel = "Back",
  isLoading = false,
  showProgress = true,
  hideFooter = false,
  className,
}: WizardLayoutProps) {
  const progressPercentage =
    totalSteps > 0
      ? Math.min(100, Math.max(0, (currentStep / totalSteps) * 100))
      : 0

  return (
    <div className={cn("flex min-h-screen flex-col bg-background", className)}>
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex max-w-md flex-col px-4 py-4">
          <div className="flex items-center justify-between mb-4">
             {onBack ? (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onBack}
                  disabled={isBackDisabled || isLoading}
                  className="-ml-2"
                >
                  <Icon icon={ChevronLeft} size="lg" />
                  <span className="sr-only">{backLabel}</span>
                </Button>
             ) : (
                <div className="w-10" />
             )}
             
             <div className="flex-1 text-center">
                <Typography variant="h2" className="font-bold text-foreground">
                  {title}
                </Typography>
             </div>
             <div className="w-10" /> {/* Spacer for centering */}
          </div>

          {showProgress && (
            <ProgressBar
              value={progressPercentage}
              className="h-1.5"
            />
          )}
          
          {description && (
             <Typography variant="caption" className="mt-2 text-center text-sm text-muted-foreground block">
                {description}
             </Typography>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col container mx-auto max-w-md p-4 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col min-h-0"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      {!hideFooter && (
        <footer className="sticky bottom-0 border-t bg-background p-4 pb-8">
          <div className="container mx-auto max-w-md">
            <Button
              className="w-full"
              size="lg"
              onClick={onNext}
              disabled={isNextDisabled || isLoading}
            >
              {isLoading ? (
                 <span className="flex items-center gap-2">
                   <Icon icon={Loader2} className="animate-spin" />
                   Processing...
                 </span>
              ) : (
                 nextLabel
              )}
            </Button>
          </div>
        </footer>
      )}
    </div>
  )
}

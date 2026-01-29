"use client"

import * as React from "react"

import { Button } from "@/components/atoms/button"
import { ModalLayout } from "@/components/templates/modal-layout"
import { Typography } from "@/components/atoms/typography"

type ConfirmationDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: "default" | "destructive"
  onConfirm: () => void
  onCancel?: () => void
  isConfirming?: boolean
  className?: string
}

export function ConfirmationDialog({
  open,
  onOpenChange,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "default",
  onConfirm,
  onCancel,
  isConfirming = false,
  className,
}: ConfirmationDialogProps) {
  const handleClose = () => {
    onOpenChange(false)
  }

  const handleCancel = () => {
    onCancel?.()
    handleClose()
  }

  const handleConfirm = () => {
    onConfirm()
  }

  return (
    <ModalLayout
      isOpen={open}
      onClose={handleClose}
      title={title}
      className={className}
    >
      <div className="space-y-4">
        <Typography variant="body" className="text-muted-foreground">
          {message}
        </Typography>

        <div className="flex justify-end gap-3 pt-2">
          <Button
            variant="ghost"
            onClick={handleCancel}
            disabled={isConfirming}
          >
            {cancelText}
          </Button>
          <Button
            variant={variant === "destructive" ? "destructive" : "default"}
            onClick={handleConfirm}
            disabled={isConfirming}
          >
            {isConfirming ? (
              <span className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Confirming...
              </span>
            ) : (
              confirmText
            )}
          </Button>
        </div>
      </div>
    </ModalLayout>
  )
}

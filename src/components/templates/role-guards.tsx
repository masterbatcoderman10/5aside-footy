"use client"

import * as React from "react"

import { Card, CardContent } from "@/components/atoms/card"
import { Spinner } from "@/components/atoms/spinner"
import { Typography } from "@/components/atoms/typography"
import { isAdmin, isSuperAdmin } from "@/lib/roles"
import { cn } from "@/lib/utils"
import { useCurrentUser } from "@/hooks/use-current-user"

type GuardProps = {
  children: React.ReactNode
  title?: string
  message?: string
  fallback?: React.ReactNode
  loadingFallback?: React.ReactNode
  className?: string
}

function GuardCard({
  title,
  message,
  className,
  children,
}: {
  title?: string
  message?: string
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div className={cn("flex min-h-[50vh] items-center justify-center p-6", className)}>
      <Card className="w-full max-w-md border border-border bg-card">
        <CardContent className="space-y-3 p-6 text-center">
          {title ? <Typography variant="h3">{title}</Typography> : null}
          {message ? (
            <Typography variant="body" className="text-muted-foreground">
              {message}
            </Typography>
          ) : null}
          {children}
        </CardContent>
      </Card>
    </div>
  )
}

function DefaultLoading({ className }: { className?: string }) {
  return (
    <GuardCard
      title="Checking access"
      message="Confirming your permissions..."
      className={className}
    >
      <div className="flex justify-center">
        <Spinner size="sm" />
      </div>
    </GuardCard>
  )
}

function DefaultDenied({
  title,
  message,
  className,
}: {
  title: string
  message: string
  className?: string
}) {
  return <GuardCard title={title} message={message} className={className} />
}

export function AdminGuard({
  children,
  title = "Admins only",
  message = "You do not have access to this section.",
  fallback,
  loadingFallback,
  className,
}: GuardProps) {
  const { user, isLoading } = useCurrentUser()

  if (isLoading) {
    return loadingFallback ? (
      <>{loadingFallback}</>
    ) : (
      <DefaultLoading className={className} />
    )
  }

  if (!isAdmin(user ?? null)) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <DefaultDenied title={title} message={message} className={className} />
    )
  }

  return <>{children}</>
}

export function SuperAdminGuard({
  children,
  title = "Super admins only",
  message = "You do not have access to this section.",
  fallback,
  loadingFallback,
  className,
}: GuardProps) {
  const { user, isLoading } = useCurrentUser()

  if (isLoading) {
    return loadingFallback ? (
      <>{loadingFallback}</>
    ) : (
      <DefaultLoading className={className} />
    )
  }

  if (!isSuperAdmin(user ?? null)) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <DefaultDenied title={title} message={message} className={className} />
    )
  }

  return <>{children}</>
}

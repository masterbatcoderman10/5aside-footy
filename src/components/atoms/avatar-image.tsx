import * as React from "react"
import { Avatar, AvatarImage as ShadcnAvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { cn, getInitials } from "@/lib/utils"

interface AvatarImageProps {
  src?: string
  name?: string
  size?: "sm" | "md" | "lg" | "xl"
  className?: string
}

export function AvatarImage({ src, name, size = "md", className }: AvatarImageProps) {
  const sizeClasses = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
    xl: "h-16 w-16"
  }

  return (
    <Avatar className={cn(sizeClasses[size], className)}>
      <ShadcnAvatarImage src={src} alt={name} />
      <AvatarFallback>{name ? getInitials(name) : "??"}</AvatarFallback>
    </Avatar>
  )
}

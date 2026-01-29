import { Badge } from "@/components/atoms/badge"
import { AvatarImage } from "@/components/atoms/avatar-image"
import { Typography } from "@/components/atoms/typography"
import { Button } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Shield, ShieldAlert } from "lucide-react"
import { type UserRole } from "@/types/roles"
import { cn } from "@/lib/utils"

export type AdminItem = {
  id: string
  userId: string
  name: string
  nickname: string | null
  role: UserRole
  avatarUrl: string | null
  isCurrentUser: boolean
}

type AdminListItemProps = {
  admin: AdminItem
  onDemote?: (adminId: string) => void
  isDemoting?: boolean
  showActions?: boolean
  className?: string
}

export function AdminListItem({
  admin,
  onDemote,
  isDemoting = false,
  showActions = true,
  className,
}: AdminListItemProps) {
  const displayName = admin.nickname || admin.name

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg border border-border bg-card p-4",
        className
      )}
    >
      <AvatarImage
        src={admin.avatarUrl || undefined}
        name={displayName}
        size="md"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Typography variant="body" className="font-medium text-foreground truncate">
            {displayName}
          </Typography>

          {admin.role === "super_admin" ? (
            <Badge variant="default" size="sm">
              <div className="flex items-center gap-1">
                <Icon icon={Shield} size="xs" />
                Super Admin
              </div>
            </Badge>
          ) : (
            <Badge variant="secondary" size="sm">
              Admin
            </Badge>
          )}
        </div>

        <Typography variant="caption" className="text-muted-foreground truncate">
          {admin.name}
        </Typography>
      </div>

      {showActions && onDemote && admin.role !== "super_admin" && !admin.isCurrentUser && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDemote(admin.id)}
          disabled={isDemoting}
        >
          <Icon icon={ShieldAlert} size="sm" />
          <span className="hidden sm:inline">Demote</span>
        </Button>
      )}

      {admin.isCurrentUser && (
        <Typography variant="caption" className="text-muted-foreground">
          You
        </Typography>
      )}
    </div>
  )
}

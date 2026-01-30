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
        "flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/50 p-4 transition-colors duration-150 hover:bg-muted md:flex-row md:items-center md:gap-4",
        className
      )}
    >
      {/* Left: Avatar + Name + Badge */}
      <div className="flex items-center gap-3 min-w-0 md:flex-1">
        <AvatarImage
          src={admin.avatarUrl || undefined}
          name={displayName}
          size="md"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Typography variant="body" className="font-medium text-foreground truncate">
              {displayName}
            </Typography>

            {admin.role === "super_admin" ? (
              <Badge variant="default" size="sm">
                <div className="flex items-center gap-1">
                  <Icon icon={Shield} size="xs" />
                  Super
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
            {admin.isCurrentUser && (
              <span className="ml-2 text-muted-foreground/70">(You)</span>
            )}
          </Typography>
        </div>
      </div>

      {/* Right: Actions - with top border on mobile */}
      {showActions && onDemote && admin.role !== "super_admin" && !admin.isCurrentUser && (
        <div className="flex items-center justify-end gap-2 pt-3 border-t border-border/50 md:pt-0 md:border-t-0 md:shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onDemote(admin.id)}
            disabled={isDemoting}
            className="text-destructive hover:text-destructive"
          >
            <Icon icon={ShieldAlert} size="sm" />
            <span>Demote</span>
          </Button>
        </div>
      )}
    </div>
  )
}

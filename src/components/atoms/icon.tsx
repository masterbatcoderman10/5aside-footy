import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface IconProps {
  icon: LucideIcon
  size?: "xs" | "sm" | "md" | "lg" | "xl"
  className?: string
}

const sizeMap = {
  xs: "h-3 w-3",   // 12px
  sm: "h-4 w-4",   // 16px
  md: "h-5 w-5",   // 20px
  lg: "h-6 w-6",   // 24px
  xl: "h-8 w-8",   // 32px
}

export function Icon({ icon: IconComponent, size = "md", className }: IconProps) {
  return (
    <IconComponent 
      className={cn(sizeMap[size], className)} 
    />
  )
}

export type { LucideIcon }
export {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CalendarDays,
  ChartNoAxesColumn,
  Check,
  CheckCircle2,
  ChevronLeft,
  ClipboardList,
  Clock,
  Crosshair,
  ExternalLink,
  Goal,
  HandHelping,
  Home,
  Loader2,
  LogIn,
  LogOut,
  Minus,
  Pencil,
  Plus,
  Search,
  Settings,
  Shield,
  ShieldAlert,
  Star,
  Target,
  TrendingUp,
  Trophy,
  User,
  UserPlus,
  Users,
  X,
  Zap,
} from "lucide-react"

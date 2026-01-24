import { Separator as ShadcnSeparator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

type SeparatorProps = React.ComponentProps<typeof ShadcnSeparator>

function Separator({ className, ...props }: SeparatorProps) {
  return <ShadcnSeparator className={className} {...props} />
}

export { Separator }

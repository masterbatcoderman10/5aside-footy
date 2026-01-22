import Link from "next/link"

import { AuthLayout } from "@/components/templates/auth-layout"
import { buttonVariants } from "@/components/atoms/button"
import { Icon } from "@/components/atoms/icon"
import { Typography } from "@/components/atoms/typography"
import { cn } from "@/lib/utils"
import { LogIn } from "lucide-react"

export default function SignInPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to log matches and track progress">
      <div className="space-y-6">
        <div className="space-y-2 text-center">
          <Typography variant="body" className="text-teal-700/80">
            Use your Google account to access the team dashboard.
          </Typography>
        </div>

        <Link
          href="/api/auth/oauth/google"
          className={cn(buttonVariants({ variant: "primary" }), "w-full")}
        >
          <Icon icon={LogIn} size="md" />
          Continue with Google
        </Link>

        <div className="text-center">
          <Typography variant="micro" className="text-teal-700/70">
            By continuing, you agree to the team rules and data policy.
          </Typography>
        </div>
      </div>
    </AuthLayout>
  )
}

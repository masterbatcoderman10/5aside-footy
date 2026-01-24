import Link from "next/link"

import { buttonVariants } from "@/components/atoms/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/atoms/card"
import { Typography } from "@/components/atoms/typography"

export default function ShowcaseIndexPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Typography variant="h1">Showcase Index</Typography>
        <Typography variant="body" className="text-muted-foreground">
          Browse atomic components in isolation. This route is intentionally
          public for quick QA and design review.
        </Typography>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Atoms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Typography variant="body" className="text-muted-foreground">
              Primitive components: buttons, inputs, typography, and more.
            </Typography>
            <Link
              href="/showcase/atoms"
              className={buttonVariants({ variant: "default" })}
            >
              Open Atoms Showcase
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Molecules</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Typography variant="body" className="text-muted-foreground">
              Complex components composed of atoms: form fields, badges, and more.
            </Typography>
            <Link
              href="/showcase/molecules"
              className={buttonVariants({ variant: "default" })}
            >
              Open Molecules Showcase
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Organisms</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Typography variant="body" className="text-muted-foreground">
              Complex components for voting: pitch view, card stacks, and ratings.
            </Typography>
            <Link
              href="/showcase/organisms"
              className={buttonVariants({ variant: "default" })}
            >
              Open Organisms Showcase
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

import * as React from "react"

import {
  AvatarImage,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Icon,
  Input,
  Pill,
  ProgressBar,
  Select,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Textarea,
  Typography,
} from "@/components/atoms"
import {
  avatarSamples,
  selectOptions,
  typographySamples,
} from "@/lib/showcase-data"

const ShowcaseIcon: React.ComponentProps<typeof Icon>["icon"] = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2v20" />
    <path d="M2 12h20" />
    <circle cx="12" cy="12" r="4" />
  </svg>
)

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-card/40 p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <Typography variant="h4">{title}</Typography>
        <Typography variant="micro" className="uppercase text-muted-foreground">
          Atom
        </Typography>
      </div>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  )
}

export default function AtomsShowcasePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Typography variant="h1">Atoms</Typography>
        <Typography variant="body" className="text-muted-foreground">
          All atomic components rendered with core variants and states.
        </Typography>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="AvatarImage">
          <div className="flex items-center gap-3">
            <AvatarImage
              size="sm"
              name={avatarSamples[0]?.name}
              src={avatarSamples[1]?.src}
            />
            <AvatarImage size="md" name={avatarSamples[0]?.name} />
            <AvatarImage
              size="lg"
              name={avatarSamples[1]?.name}
              src={avatarSamples[1]?.src}
            />
          </div>
        </Section>

        <Section title="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="error">Error</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </Section>

        <Section title="Button">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Button isLoading>Loading</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Section title="Card">
          <Card>
            <CardHeader>
              <CardTitle>Match Summary</CardTitle>
              <CardDescription>Sunday 8:00 PM - Powerleague</CardDescription>
            </CardHeader>
            <CardContent>
              <Typography variant="body">
                Scoreline and attendance details live here.
              </Typography>
            </CardContent>
            <CardFooter className="justify-between">
              <Badge variant="outline">Pending</Badge>
              <Button size="sm">Open</Button>
            </CardFooter>
          </Card>
        </Section>

        <Section title="Icon">
          <div className="flex items-center gap-4">
            <Icon icon={ShowcaseIcon} size="xs" />
            <Icon icon={ShowcaseIcon} size="sm" />
            <Icon icon={ShowcaseIcon} size="md" />
            <Icon icon={ShowcaseIcon} size="lg" />
            <Icon icon={ShowcaseIcon} size="xl" />
          </div>
        </Section>

        <Section title="Input">
          <div className="space-y-3">
            <Input placeholder="Default input" />
            <Input placeholder="Error state" error />
            <Input placeholder="Disabled input" disabled />
          </div>
        </Section>

        <Section title="Pill">
          <div className="flex flex-wrap gap-2">
            <Pill label="Unselected" />
            <Pill label="Selected" selected />
          </div>
        </Section>

        <Section title="ProgressBar">
          <div className="space-y-3">
            <ProgressBar value={0} max={100} />
            <ProgressBar value={50} max={100} />
            <ProgressBar value={100} max={100} />
          </div>
        </Section>

        <Section title="Select">
          <div className="space-y-3">
            <Select
              options={selectOptions}
              placeholder="Select an option"
              defaultValue={selectOptions[0]?.value}
            />
            <Select
              options={selectOptions}
              placeholder="Disabled"
              disabled
            />
          </div>
        </Section>

        <Section title="Separator">
          <div className="space-y-4">
            <Separator />
            <div className="flex h-10 items-center gap-3">
              <Typography variant="caption">Left</Typography>
              <Separator orientation="vertical" />
              <Typography variant="caption">Right</Typography>
            </div>
          </div>
        </Section>

        <Section title="Skeleton">
          <div className="space-y-3">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </Section>

        <Section title="Slider">
          <div className="space-y-4">
            <Slider label="Intensity" defaultValue={3} />
            <Slider label="Opposition" defaultValue={4} showValueLabel={false} />
          </div>
        </Section>

        <Section title="Spinner">
          <div className="flex items-center gap-3">
            <Spinner size="xs" />
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
            <Spinner size="xl" />
          </div>
        </Section>

        <Section title="Switch">
          <div className="flex items-center gap-4">
            <Switch defaultChecked />
            <Switch />
            <Switch disabled />
          </div>
        </Section>

        <Section title="Textarea">
          <div className="space-y-3">
            <Textarea placeholder="Default textarea" />
            <Textarea placeholder="Error textarea" error />
          </div>
        </Section>

        <Section title="Typography">
          <div className="space-y-4">
            {typographySamples.map((sample) => {
              const variant =
                sample.variant as React.ComponentProps<typeof Typography>["variant"]
              return (
                <div key={sample.variant} className="space-y-1">
                  <Typography
                    variant="micro"
                    className="uppercase text-muted-foreground"
                  >
                    {sample.variant}
                  </Typography>
                  <Typography variant={variant}>{sample.text}</Typography>
                </div>
              )
            })}
          </div>
        </Section>
      </div>
    </div>
  )
}

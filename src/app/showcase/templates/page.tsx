"use client"

import * as React from "react"
import { Typography, Button } from "@/components/atoms"
import { cn } from "@/lib/utils"
import {
  ActionWidgetTemplate,
  ModalLayout,
  WizardLayout,
  AuthLayout,
  DesktopOnly,
  MobileOnly,
} from "@/components/templates"

function Section({
  title,
  description,
  children,
  fullWidth = false,
}: {
  title: string
  description?: string
  children: React.ReactNode
  fullWidth?: boolean
}) {
  return (
    <section
      className={`rounded-2xl border border-border bg-card/40 p-5 shadow-sm ${fullWidth ? "lg:col-span-2" : ""}`}
    >
      <div className="flex items-center justify-between">
        <Typography variant="h4">{title}</Typography>
        <Typography variant="micro" className="uppercase text-muted-foreground">
          Template
        </Typography>
      </div>
      {description && (
        <Typography variant="caption" className="mt-1 text-muted-foreground">
          {description}
        </Typography>
      )}
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default function TemplatesShowcasePage() {
  // ModalLayout state
  const [modalOpen, setModalOpen] = React.useState(false)

  // WizardLayout state
  const [wizardStep, setWizardStep] = React.useState(1)
  const totalWizardSteps = 4

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Typography variant="h1">Templates</Typography>
        <Typography variant="body" className="text-muted-foreground">
          Page-level layout components that compose organisms, molecules, and
          atoms into full screen structures.
        </Typography>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* ActionWidgetTemplate */}
        <Section
          title="ActionWidgetTemplate"
          description="Desktop action panel - composes NotchContent organism in styled container."
        >
          <div className="max-w-md mx-auto">
            <ActionWidgetTemplate
              title="Next Match"
              subtitle="Sunday, 8:00 PM"
              detail="Powerleague - 5-a-side"
              badgeLabel="Pending"
              badgeVariant="secondary"
              actionLabel="View Details"
              onAction={() => console.log("View details clicked")}
            />
          </div>
        </Section>

        {/* ResponsiveOnly */}
        <Section
          title="ResponsiveOnly"
          description="DesktopOnly and MobileOnly utility components for conditional rendering."
        >
          <div className="space-y-4">
            <DesktopOnly>
              <div className="rounded-lg border-2 border-dashed border-primary bg-primary/10 p-4 text-center">
                <Typography variant="body" className="font-medium text-primary">
                  This only shows on Desktop (md+)
                </Typography>
              </div>
            </DesktopOnly>
            <MobileOnly>
              <div className="rounded-lg border-2 border-dashed border-accent bg-accent/10 p-4 text-center">
                <Typography variant="body" className="font-medium text-accent-foreground">
                  This only shows on Mobile (&lt;md)
                </Typography>
              </div>
            </MobileOnly>
            <div className="rounded-lg bg-muted p-4 text-center">
              <Typography variant="caption" className="text-muted-foreground">
                Resize your browser to see the conditional rendering.
              </Typography>
            </div>
          </div>
        </Section>

        {/* ModalLayout */}
        <Section
          title="ModalLayout"
          description="Accessible modal dialog with shadcn Dialog primitives - focus trap, keyboard nav, ARIA."
        >
          <div className="flex justify-center">
            <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
          </div>
          <ModalLayout
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Example Modal"
            description="This modal uses shadcn Dialog for accessibility."
            footer={
              <>
                <Button variant="ghost" onClick={() => setModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setModalOpen(false)}>Confirm</Button>
              </>
            }
          >
            <div className="space-y-4">
              <Typography variant="body">
                The ModalLayout template integrates Radix UI Dialog primitives
                for proper accessibility:
              </Typography>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Focus trapping within modal</li>
                <li>Keyboard navigation (Escape to close)</li>
                <li>Screen reader announcements</li>
                <li>Proper ARIA attributes</li>
                <li>Body scroll locking</li>
              </ul>
            </div>
          </ModalLayout>
        </Section>

        {/* WizardLayout */}
        <Section
          title="WizardLayout"
          description="Multi-step flow template with progress bar, navigation, and step transitions."
          fullWidth
        >
          <div className="border rounded-2xl overflow-hidden bg-background">
            <WizardLayout
              currentStep={wizardStep}
              totalSteps={totalWizardSteps}
              title={`Step ${wizardStep}`}
              description={`This is step ${wizardStep} of ${totalWizardSteps}`}
              showProgress={true}
              onBack={wizardStep > 1 ? () => setWizardStep((s) => s - 1) : undefined}
              onNext={() => setWizardStep((s) => Math.min(s + 1, totalWizardSteps))}
              nextLabel={wizardStep === totalWizardSteps ? "Finish" : "Next"}
              isNextDisabled={false}
              className="min-h-[400px]"
            >
              <div className="flex items-center justify-center h-48">
                <div className="text-center space-y-4">
                  <Typography variant="h3">Step {wizardStep} Content</Typography>
                  <Typography variant="body" className="text-muted-foreground">
                    Uses ProgressBar atom for progress indication.
                  </Typography>
                  <div className="flex gap-2 justify-center">
                    {Array.from({ length: totalWizardSteps }, (_, i) => (
                      <Button
                        key={i}
                        variant="ghost"
                        size="icon"
                        onClick={() => setWizardStep(i + 1)}
                        className={cn(
                          "h-8 w-8 rounded-full text-sm font-medium transition-colors",
                          i + 1 === wizardStep
                            ? "bg-primary text-primary-foreground hover:bg-primary/90"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        )}
                      >
                        {i + 1}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </WizardLayout>
          </div>
        </Section>

        {/* AuthLayout */}
        <Section
          title="AuthLayout"
          description="Centered card layout for authentication screens with branding."
          fullWidth
        >
          <div className="border rounded-2xl overflow-hidden">
            <AuthLayout>
              <div className="space-y-4 text-center">
                <Typography variant="h3">Welcome Back</Typography>
                <Typography variant="body" className="text-muted-foreground">
                  Sign in to your account to continue.
                </Typography>
                <Button className="w-full" onClick={() => console.log("Sign in")}>
                  Sign in with Google
                </Button>
              </div>
            </AuthLayout>
          </div>
        </Section>

        {/* DashboardLayout Note */}
        <Section
          title="DashboardLayout"
          description="Main app shell - not shown here as it wraps this showcase page."
        >
          <div className="rounded-lg bg-muted/50 p-6 text-center">
            <Typography variant="body" className="text-muted-foreground">
              DashboardLayout is the template wrapping this entire showcase.
              <br />
              <span className="text-xs">
                Desktop: Sidebar + Content | Mobile: Bottom Tab Bar + Dynamic Notch
              </span>
            </Typography>
          </div>
        </Section>
      </div>
    </div>
  )
}

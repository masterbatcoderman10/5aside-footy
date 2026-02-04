/**
 * Templates Barrel Export
 *
 * Central export file for all template components.
 * Keep exports in alphabetical order for consistency.
 * Use named exports to avoid circular dependencies.
 */

export { ActionWidgetTemplate, type ActionWidgetTemplateProps } from "./action-widget-template"
export { AdminGuard, SuperAdminGuard } from "./role-guards"
export { AuthLayout } from "./auth-layout"
export { DashboardLayout } from "./dashboard-layout"
export { ModalLayout } from "./modal-layout"
export { DesktopOnly, MobileOnly } from "./responsive-only"
export {
  BestGoalStep,
  PerformanceStep,
  PositionsStep,
  SummaryStep,
} from "./stats-wizard"
export { WizardLayout } from "./wizard-layout"

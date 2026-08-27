import { DashboardHeader } from '@/components/dashboard-header'
import { HealthStatusBadge } from '@/components/health-status-badge'
import { VitalsSummary } from '@/components/vitals-summary'
import { SmartAlerts } from '@/components/smart-alerts'
import { SosButton } from '@/components/sos-button'

export default function Page() {
  return (
    <main className="min-h-screen pb-28">
      <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
        <DashboardHeader />
        <HealthStatusBadge />
        <VitalsSummary />
        <SmartAlerts />
      </div>
      <SosButton />
    </main>
  )
}

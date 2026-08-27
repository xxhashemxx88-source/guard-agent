import { HeartPulse } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export function DashboardHeader() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <HeartPulse className="size-6" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{today}</p>
          <h1 className="text-2xl font-bold leading-tight text-foreground">
            Good day, Alex
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-success" />
          </span>
          <span className="text-sm font-semibold text-foreground">
            Sensors connected & syncing safely
          </span>
        </div>
        <ThemeToggle />
      </div>
    </header>
  )
}

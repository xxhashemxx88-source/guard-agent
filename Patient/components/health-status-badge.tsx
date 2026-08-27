import { ShieldCheck } from 'lucide-react'

export function HealthStatusBadge() {
  return (
    <section
      aria-label="Overall health status"
      className="relative overflow-hidden rounded-3xl border border-success/25 bg-gradient-to-br from-accent/60 to-secondary/50 p-6 sm:p-8"
    >
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-success text-success-foreground shadow-sm">
          <ShieldCheck className="size-8" aria-hidden="true" />
        </span>
        <div className="space-y-1.5">
          <p className="text-sm font-semibold uppercase tracking-wide text-success">
            Overall status
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-foreground text-balance sm:text-4xl">
            Stable &amp; Safe Today
          </h2>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground text-pretty">
            All your readings look calm and within a comfortable range. Keep
            doing what feels good — we&apos;re watching gently in the background.
          </p>
        </div>
      </div>
    </section>
  )
}

import { CalendarClock, MapPin, Stethoscope } from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import type { Patient } from "@/lib/ms-data"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
}

export function PatientOverview({ patient }: { patient: Patient }) {
  const facts = [
    { icon: Stethoscope, label: "MS Type", value: patient.msType },
    { icon: CalendarClock, label: "Last Relapse", value: patient.lastRelapse },
    { icon: MapPin, label: "Ward", value: patient.room },
  ]

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/12 text-lg font-semibold text-primary">
            {initials(patient.name)}
          </span>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-semibold text-card-foreground text-balance">{patient.name}</h1>
              <StatusBadge status={patient.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {patient.age} yrs · {patient.sex} · <span className="text-foreground">{patient.diagnosis}</span>
            </p>
            <p className="mt-0.5 font-mono text-xs text-muted-foreground">ID {patient.id.toUpperCase()}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 px-4 py-2.5">
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">EDSS</p>
            <p className="font-mono text-2xl font-semibold text-card-foreground tabular-nums">
              {patient.edss.toFixed(1)}
            </p>
          </div>
          <div className="h-8 w-px bg-border" />
          <p className="max-w-28 text-[11px] leading-tight text-muted-foreground text-pretty">
            Expanded Disability Status Scale
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-2 border-t border-border pt-4 sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label} className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              <f.icon className="size-4" />
            </span>
            <div>
              <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{f.label}</dt>
              <dd className="text-sm font-medium text-card-foreground">{f.value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}

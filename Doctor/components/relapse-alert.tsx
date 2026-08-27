"use client"

import { BrainCircuit, CheckCircle2, TriangleAlert } from "lucide-react"
import type { PatientStatus, SensorConfig } from "@/lib/ms-data"
import { cn } from "@/lib/utils"

export function RelapseAlert({
  status,
  breaching,
  confidence,
}: {
  status: PatientStatus
  breaching: SensorConfig[]
  confidence: number
}) {
  const isAlert = status === "risk" || breaching.length >= 2
  const isWatch = !isAlert && (status === "caution" || breaching.length === 1)

  if (!isAlert && !isWatch) {
    return (
      <section
        className="flex items-center gap-3 rounded-xl border border-stable/25 bg-stable/8 px-4 py-3"
        role="status"
      >
        <CheckCircle2 className="size-5 shrink-0 text-stable" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-stable">No relapse signature detected</p>
          <p className="text-xs text-muted-foreground">
            All monitored biomarkers within personalized baseline. Model confidence {(confidence * 100).toFixed(0)}%.
          </p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-[11px] text-muted-foreground sm:flex">
          <BrainCircuit className="size-3.5" /> Relapse Prediction Model
        </span>
      </section>
    )
  }

  const drivers = breaching.map((b) => b.title)
  const message =
    drivers.length >= 2
      ? `${drivers.slice(0, -1).join(", ")} + ${drivers.slice(-1)} anomalies detected`
      : drivers.length === 1
        ? `${drivers[0]} deviation trending toward threshold`
        : "Multivariate drift consistent with prodromal MS activity"

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-xl border px-4 py-3.5",
        isAlert ? "border-risk/40 bg-risk/10" : "border-caution/40 bg-caution/10",
      )}
      role="alert"
    >
      <span
        className={cn(
          "absolute inset-y-0 left-0 w-1",
          isAlert ? "bg-risk" : "bg-caution",
        )}
        aria-hidden
      />
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg",
            isAlert ? "bg-risk/15 text-risk" : "bg-caution/20 text-caution",
          )}
        >
          <TriangleAlert className="size-5 animate-pulse-ring" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className={cn("text-sm font-semibold", isAlert ? "text-risk" : "text-caution")}>
              {isAlert ? "Early MS Relapse Warning" : "Elevated Relapse Watch"}
            </p>
            <span className="inline-flex items-center gap-1 rounded-md bg-background/60 px-1.5 py-0.5 text-[11px] font-medium text-foreground">
              <BrainCircuit className="size-3" />
              {(confidence * 100).toFixed(0)}% confidence
            </span>
          </div>
          <p className="mt-0.5 text-sm text-foreground text-pretty">{message}.</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Recommended: review telemetry window, consider clinical assessment and MRI scheduling.
          </p>
        </div>
      </div>
    </section>
  )
}

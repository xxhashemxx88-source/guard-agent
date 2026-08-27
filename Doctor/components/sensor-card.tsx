"use client"

import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react"
import { Sparkline } from "@/components/sparkline"
import { isBreaching, type PatientStatus, type SensorConfig } from "@/lib/ms-data"
import { cn } from "@/lib/utils"

export function SensorCard({
  cfg,
  history,
  status,
}: {
  cfg: SensorConfig
  history: number[]
  status: PatientStatus
}) {
  const value = history[history.length - 1] ?? 0
  const prev = history[history.length - 2] ?? value
  const delta = value - prev
  const breaching = isBreaching(cfg, value)

  const Trend = delta > 0.02 ? ArrowUpRight : delta < -0.02 ? ArrowDownRight : Minus

  return (
    <div
      className={cn(
        "group relative flex flex-col rounded-xl border bg-card p-4 transition-colors",
        breaching ? "border-risk/40" : "border-border hover:border-primary/30",
      )}
    >
      {breaching && <span className="absolute right-3 top-3 size-2 rounded-full bg-risk animate-pulse-ring" />}

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-card-foreground">{cfg.title}</h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground">
            <span className="size-1.5 rounded-full" style={{ background: cfg.chart }} />
            {cfg.sensor}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-end justify-between gap-2">
        <div>
          <p className="text-[11px] text-muted-foreground">{cfg.primaryLabel}</p>
          <div className="flex items-baseline gap-1.5">
            <span
              className={cn("font-mono text-2xl font-semibold tabular-nums", breaching ? "text-risk" : "text-card-foreground")}
            >
              {value.toFixed(cfg.key === "temp" ? 1 : cfg.key === "tremor" ? 1 : cfg.unit.includes("SDNN") ? 0 : 1)}
            </span>
            <span className="text-xs text-muted-foreground">{cfg.unit}</span>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-medium tabular-nums",
            delta > 0.02 ? "bg-muted text-foreground" : delta < -0.02 ? "bg-muted text-foreground" : "text-muted-foreground",
          )}
        >
          <Trend className="size-3" />
          {Math.abs(delta).toFixed(2)}
        </span>
      </div>

      <div className="mt-2 -mx-1">
        <Sparkline data={history} color={cfg.chart} threshold={cfg.threshold} />
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2 border-t border-border pt-2.5">
        {cfg.secondary.map((s) => (
          <div key={s.label} className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-wide text-muted-foreground">{s.label}</p>
            <p className="truncate text-xs font-medium text-card-foreground">{s.value(value, status)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

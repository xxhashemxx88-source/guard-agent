"use client"

import { useMemo, useState } from "react"
import { Radio } from "lucide-react"
import { SENSORS, type SensorKey, type TelemetryPoint } from "@/lib/ms-data"
import { cn } from "@/lib/utils"

const W = 720
const H = 240
const PAD = { top: 16, right: 16, bottom: 22, left: 34 }

export function TelemetryChart({ history }: { history: TelemetryPoint[] }) {
  const [active, setActive] = useState<Record<SensorKey, boolean>>({
    gait: true,
    hrv: true,
    eda: true,
    temp: false,
    tremor: true,
  })

  const visible = SENSORS.filter((s) => active[s.key])

  // normalize each series 0..1 independently so they share one canvas cleanly
  const series = useMemo(() => {
    return SENSORS.map((cfg) => {
      const vals = history.map((h) => h[cfg.key])
      const min = Math.min(...vals, cfg.threshold)
      const max = Math.max(...vals, cfg.threshold)
      const range = max - min || 1
      const norm = (v: number) => (v - min) / range
      return { cfg, vals, norm }
    })
  }, [history])

  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom
  const x = (i: number) => PAD.left + (i / Math.max(history.length - 1, 1)) * plotW
  const y = (n: number) => PAD.top + (1 - n) * plotH

  return (
    <section className="rounded-xl border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            <h2 className="text-sm font-semibold text-card-foreground">Live Sensor Telemetry</h2>
          </div>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Radio className="size-3.5" />
            Real-time multi-stream · normalized · dashed lines mark thresholds
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {SENSORS.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive((a) => ({ ...a, [s.key]: !a[s.key] }))}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors",
                active[s.key] ? "border-border bg-muted text-foreground" : "border-transparent text-muted-foreground",
              )}
              aria-pressed={active[s.key]}
            >
              <span
                className="size-2 rounded-full"
                style={{ background: s.chart, opacity: active[s.key] ? 1 : 0.4 }}
              />
              {s.title.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <svg viewBox={`0 0 ${W} ${H}`} width="100%" className="h-auto w-full" role="img" aria-label="Live telemetry chart">
          {[0, 0.25, 0.5, 0.75, 1].map((g) => (
            <line
              key={g}
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(g)}
              y2={y(g)}
              stroke="var(--border)"
              strokeWidth="1"
            />
          ))}
          {["100%", "75%", "50%", "25%", "0%"].map((lbl, i) => (
            <text
              key={lbl}
              x={PAD.left - 6}
              y={PAD.top + (i / 4) * plotH + 3}
              textAnchor="end"
              className="fill-muted-foreground"
              style={{ fontSize: 9 }}
            >
              {lbl}
            </text>
          ))}

          {series
            .filter((s) => active[s.cfg.key])
            .map((s) => {
              const ty = y(s.norm(s.cfg.threshold))
              return (
                <line
                  key={`thr-${s.cfg.key}`}
                  x1={PAD.left}
                  x2={W - PAD.right}
                  y1={ty}
                  y2={ty}
                  stroke={s.cfg.chart}
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  opacity="0.45"
                />
              )
            })}

          {series
            .filter((s) => active[s.cfg.key])
            .map((s) => {
              const d = s.vals
                .map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(s.norm(v)).toFixed(1)}`)
                .join(" ")
              const lastI = s.vals.length - 1
              return (
                <g key={s.cfg.key}>
                  <path d={d} fill="none" stroke={s.cfg.chart} strokeWidth="1.75" strokeLinejoin="round" />
                  <circle cx={x(lastI)} cy={y(s.norm(s.vals[lastI]))} r="3" fill={s.cfg.chart} />
                  <circle
                    cx={x(lastI)}
                    cy={y(s.norm(s.vals[lastI]))}
                    r="6"
                    fill={s.cfg.chart}
                    opacity="0.22"
                    className="animate-pulse-ring"
                  />
                </g>
              )
            })}

          <text x={PAD.left} y={H - 6} className="fill-muted-foreground" style={{ fontSize: 9 }}>
            −{history.length}s
          </text>
          <text x={W - PAD.right} y={H - 6} textAnchor="end" className="fill-muted-foreground" style={{ fontSize: 9 }}>
            now
          </text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-border pt-3">
        {visible.map((s) => {
          const last = history[history.length - 1]?.[s.key] ?? 0
          return (
            <div key={s.key} className="flex items-center gap-1.5 text-xs">
              <span className="size-2 rounded-full" style={{ background: s.chart }} />
              <span className="text-muted-foreground">{s.title}</span>
              <span className="font-mono font-medium text-foreground tabular-nums">
                {last.toFixed(1)}
                <span className="ml-0.5 text-[10px] text-muted-foreground">{s.unit}</span>
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

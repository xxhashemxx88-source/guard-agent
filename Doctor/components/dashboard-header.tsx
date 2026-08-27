"use client"

import { useEffect, useState } from "react"
import { BrainCircuit, Wifi } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export function DashboardHeader() {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      )
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md sm:px-5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-lg bg-primary/12 text-primary">
          <BrainCircuit className="size-5" />
        </span>
        <div className="leading-tight">
          <h1 className="text-sm font-semibold text-foreground">NeuroSense MS</h1>
          <p className="hidden text-[11px] text-muted-foreground sm:block">Relapse Monitoring Console</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <span className="hidden items-center gap-1.5 rounded-md border border-stable/25 bg-stable/8 px-2 py-1 text-[11px] font-medium text-stable sm:flex">
          <Wifi className="size-3.5" />
          Sensor Mesh Online
        </span>
        <span className="hidden font-mono text-xs text-muted-foreground tabular-nums sm:inline">{time}</span>
        <ThemeToggle />
      </div>
    </header>
  )
}

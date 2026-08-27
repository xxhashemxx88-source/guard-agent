"use client"

import { Activity, Search } from "lucide-react"
import { useState } from "react"
import { PATIENTS, STATUS_META, type Patient } from "@/lib/ms-data"
import { cn } from "@/lib/utils"

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
}

export function PatientSidebar({
  selectedId,
  onSelect,
}: {
  selectedId: string
  onSelect: (p: Patient) => void
}) {
  const [query, setQuery] = useState("")
  const filtered = PATIENTS.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))

  const counts = {
    risk: PATIENTS.filter((p) => p.status === "risk").length,
    caution: PATIENTS.filter((p) => p.status === "caution").length,
    stable: PATIENTS.filter((p) => p.status === "stable").length,
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-border bg-sidebar lg:h-[calc(100vh-3.5rem)] lg:w-72 lg:border-r">
      <div className="border-b border-border p-4">
        <div className="flex items-center gap-2">
          <Activity className="size-4 text-primary" />
          <h2 className="text-sm font-semibold text-sidebar-foreground">Monitored Cohort</h2>
        </div>
        <div className="mt-3 flex gap-1.5">
          {(["risk", "caution", "stable"] as const).map((k) => (
            <div key={k} className="flex flex-1 items-center gap-1.5 rounded-md bg-muted px-2 py-1.5">
              <span className={cn("size-1.5 rounded-full", STATUS_META[k].dot)} />
              <span className="font-mono text-sm font-semibold text-foreground">{counts[k]}</span>
            </div>
          ))}
        </div>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patients"
            className="h-8 w-full rounded-md border border-border bg-background pl-8 pr-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-2" aria-label="Patient list">
        <ul className="flex flex-col gap-1">
          {filtered.map((p) => {
            const meta = STATUS_META[p.status]
            const active = p.id === selectedId
            return (
              <li key={p.id}>
                <button
                  onClick={() => onSelect(p)}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border px-2.5 py-2 text-left transition-colors",
                    active
                      ? "border-primary/40 bg-primary/8"
                      : "border-transparent hover:border-border hover:bg-muted",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                      active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                    )}
                  >
                    {initials(p.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-sidebar-foreground">{p.name}</span>
                      <span className={cn("size-2 shrink-0 rounded-full", meta.dot)} aria-hidden />
                    </span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span className="font-mono">{p.msType}</span>
                      <span className="opacity-40">•</span>
                      <span className={meta.text}>{meta.label}</span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { PatientSidebar } from "@/components/patient-sidebar"
import { PatientOverview } from "@/components/patient-overview"
import { SensorCard } from "@/components/sensor-card"
import { RelapseAlert } from "@/components/relapse-alert"
import { TelemetryChart } from "@/components/telemetry-chart"
import {
  buildHistory,
  isBreaching,
  PATIENTS,
  sampleSensor,
  SENSORS,
  type Patient,
  type TelemetryPoint,
} from "@/lib/ms-data"

const WINDOW = 48

export function MSDashboard() {
  const [patient, setPatient] = useState<Patient>(PATIENTS[0])
  const [history, setHistory] = useState<TelemetryPoint[]>(() => buildHistory(PATIENTS[0].status, WINDOW))
  const tickRef = useRef(WINDOW)

  // rebuild the window when switching patients
  useEffect(() => {
    tickRef.current = WINDOW
    setHistory(buildHistory(patient.status, WINDOW))
  }, [patient])

  // stream a new sample every second
  useEffect(() => {
    const id = setInterval(() => {
      const t = ++tickRef.current
      setHistory((prev) => {
        const point = { t } as TelemetryPoint
        for (const cfg of SENSORS) {
          point[cfg.key] = sampleSensor(cfg, patient.status, t)
        }
        return [...prev.slice(1), point]
      })
    }, 1000)
    return () => clearInterval(id)
  }, [patient])

  const perSensor = useMemo(
    () =>
      SENSORS.map((cfg) => ({
        cfg,
        values: history.map((h) => h[cfg.key]),
      })),
    [history],
  )

  const breaching = useMemo(
    () => perSensor.filter((s) => isBreaching(s.cfg, s.values[s.values.length - 1] ?? 0)).map((s) => s.cfg),
    [perSensor],
  )

  const confidence = useMemo(() => {
    const base = patient.status === "risk" ? 0.82 : patient.status === "caution" ? 0.64 : 0.93
    return Math.min(0.98, base + breaching.length * 0.04)
  }, [patient.status, breaching.length])

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="flex flex-col lg:flex-row">
        <PatientSidebar selectedId={patient.id} onSelect={setPatient} />

        <main className="flex-1 space-y-4 p-4 sm:p-5 lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto">
          <PatientOverview patient={patient} />

          <RelapseAlert status={patient.status} breaching={breaching} confidence={confidence} />

          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">Live Sensor Metrics</h2>
              <span className="text-[11px] text-muted-foreground">5 IoT streams · 1 Hz</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
              {perSensor.map(({ cfg, values }) => (
                <SensorCard key={cfg.key} cfg={cfg} history={values} status={patient.status} />
              ))}
            </div>
          </div>

          <TelemetryChart history={history} />
        </main>
      </div>
    </div>
  )
}

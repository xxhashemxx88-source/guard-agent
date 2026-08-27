export type PatientStatus = "stable" | "caution" | "risk"

export type Patient = {
  id: string
  name: string
  age: number
  sex: string
  diagnosis: string
  msType: string
  status: PatientStatus
  edss: number // Expanded Disability Status Scale
  lastRelapse: string
  room: string
}

export const STATUS_META: Record<
  PatientStatus,
  { label: string; tone: string; dot: string; text: string }
> = {
  stable: {
    label: "Stable",
    tone: "bg-stable/12 text-stable border-stable/25",
    dot: "bg-stable",
    text: "text-stable",
  },
  caution: {
    label: "Caution",
    tone: "bg-caution/15 text-caution border-caution/30",
    dot: "bg-caution",
    text: "text-caution",
  },
  risk: {
    label: "Relapse Risk",
    tone: "bg-risk/12 text-risk border-risk/25",
    dot: "bg-risk",
    text: "text-risk",
  },
}

export const PATIENTS: Patient[] = [
  {
    id: "ms-2041",
    name: "Elena Rossi",
    age: 34,
    sex: "F",
    diagnosis: "Relapsing-Remitting MS",
    msType: "RRMS",
    status: "risk",
    edss: 3.5,
    lastRelapse: "8 months ago",
    room: "N-204",
  },
  {
    id: "ms-1876",
    name: "Marcus Feld",
    age: 47,
    sex: "M",
    diagnosis: "Secondary Progressive MS",
    msType: "SPMS",
    status: "caution",
    edss: 5.0,
    lastRelapse: "3 weeks ago",
    room: "N-118",
  },
  {
    id: "ms-3320",
    name: "Aisha Nadeem",
    age: 29,
    sex: "F",
    diagnosis: "Relapsing-Remitting MS",
    msType: "RRMS",
    status: "stable",
    edss: 1.5,
    lastRelapse: "2 years ago",
    room: "N-231",
  },
  {
    id: "ms-2298",
    name: "Tomas Berg",
    age: 52,
    sex: "M",
    diagnosis: "Primary Progressive MS",
    msType: "PPMS",
    status: "caution",
    edss: 6.0,
    lastRelapse: "n/a",
    room: "N-140",
  },
  {
    id: "ms-4102",
    name: "Priya Sharma",
    age: 41,
    sex: "F",
    diagnosis: "Relapsing-Remitting MS",
    msType: "RRMS",
    status: "stable",
    edss: 2.0,
    lastRelapse: "14 months ago",
    room: "N-209",
  },
  {
    id: "ms-1550",
    name: "Owen Clarke",
    age: 38,
    sex: "M",
    diagnosis: "Relapsing-Remitting MS",
    msType: "RRMS",
    status: "stable",
    edss: 2.5,
    lastRelapse: "10 months ago",
    room: "N-127",
  },
]

export type SensorKey = "gait" | "hrv" | "eda" | "temp" | "tremor"

export type SensorConfig = {
  key: SensorKey
  title: string
  sensor: string
  chart: string // css var color
  unit: string
  // baseline sample value; higher risk patients drift toward threshold
  base: (status: PatientStatus) => number
  amplitude: number
  threshold: number
  // whether crossing above or below threshold is the alarm condition
  direction: "above" | "below"
  primaryLabel: string
  secondary: { label: string; value: (v: number, status: PatientStatus) => string }[]
}

const riskBias: Record<PatientStatus, number> = { stable: 0, caution: 0.45, risk: 1 }

export const SENSORS: SensorConfig[] = [
  {
    key: "gait",
    title: "Gait & Balance",
    sensor: "IMU Sensor",
    chart: "var(--chart-1)",
    unit: "° sway",
    base: (s) => 2.4 + riskBias[s] * 5.6,
    amplitude: 0.8,
    threshold: 6.5,
    direction: "above",
    primaryLabel: "Postural Sway Rate",
    secondary: [
      {
        label: "Step Symmetry",
        value: (_v, s) => `${(96 - riskBias[s] * 22).toFixed(0)}%`,
      },
      {
        label: "Gait Ataxia Index",
        value: (_v, s) => (0.12 + riskBias[s] * 0.55).toFixed(2),
      },
    ],
  },
  {
    key: "hrv",
    title: "Autonomic (HRV)",
    sensor: "PPG Sensor",
    chart: "var(--chart-2)",
    unit: "ms SDNN",
    base: (s) => 62 - riskBias[s] * 34,
    amplitude: 3,
    threshold: 35,
    direction: "below",
    primaryLabel: "HRV — SDNN",
    secondary: [
      {
        label: "RMSSD",
        value: (_v, s) => `${(48 - riskBias[s] * 26).toFixed(0)} ms`,
      },
      {
        label: "Vagal Tone",
        value: (_v, s) => (s === "risk" ? "Suppressed" : s === "caution" ? "Reduced" : "Normal"),
      },
    ],
  },
  {
    key: "eda",
    title: "Electrodermal Activity",
    sensor: "EDA / GSR Sensor",
    chart: "var(--chart-3)",
    unit: "µS",
    base: (s) => 4.5 + riskBias[s] * 8.5,
    amplitude: 1.2,
    threshold: 11,
    direction: "above",
    primaryLabel: "Skin Conductance",
    secondary: [
      {
        label: "Sympathetic Arousal",
        value: (_v, s) => (s === "risk" ? "High" : s === "caution" ? "Elevated" : "Low"),
      },
      {
        label: "SCR Peaks / min",
        value: (_v, s) => `${(3 + riskBias[s] * 11).toFixed(0)}`,
      },
    ],
  },
  {
    key: "temp",
    title: "Skin Temperature",
    sensor: "Thermistor",
    chart: "var(--chart-4)",
    unit: "°C",
    base: (s) => 36.6 + riskBias[s] * 1.5,
    amplitude: 0.15,
    threshold: 37.8,
    direction: "above",
    primaryLabel: "Core-Skin Temp",
    secondary: [
      {
        label: "Uhthoff Threshold",
        value: () => "37.8 °C",
      },
      {
        label: "Thermal Margin",
        value: (v) => `${(37.8 - v).toFixed(2)} °C`,
      },
    ],
  },
  {
    key: "tremor",
    title: "Micro-Tremors",
    sensor: "HF Accelerometer",
    chart: "var(--chart-5)",
    unit: "Hz",
    base: (s) => 3.2 + riskBias[s] * 3.4,
    amplitude: 0.4,
    threshold: 5.5,
    direction: "above",
    primaryLabel: "Intention Tremor Freq",
    secondary: [
      {
        label: "Amplitude",
        value: (_v, s) => `${(0.4 + riskBias[s] * 1.9).toFixed(1)} mm`,
      },
      {
        label: "Tremor Type",
        value: (_v, s) => (s === "stable" ? "Physiologic" : "Intention"),
      },
    ],
  },
]

// deterministic pseudo-random so SSR/CSR match, seeded per tick
export function noise(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}

export function sampleSensor(cfg: SensorConfig, status: PatientStatus, tick: number) {
  const base = cfg.base(status)
  const wobble = (noise(tick + cfg.key.length) - 0.5) * 2 * cfg.amplitude
  const drift = Math.sin(tick / 9 + cfg.key.length) * cfg.amplitude * 0.6
  return +(base + wobble + drift).toFixed(2)
}

export type TelemetryPoint = { t: number } & Record<SensorKey, number>

export function buildHistory(status: PatientStatus, length: number): TelemetryPoint[] {
  const out: TelemetryPoint[] = []
  for (let i = 0; i < length; i++) {
    const point = { t: i } as TelemetryPoint
    for (const cfg of SENSORS) {
      point[cfg.key] = sampleSensor(cfg, status, i)
    }
    out.push(point)
  }
  return out
}

export function isBreaching(cfg: SensorConfig, value: number) {
  return cfg.direction === "above" ? value >= cfg.threshold : value <= cfg.threshold
}

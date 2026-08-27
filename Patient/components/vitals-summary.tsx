import {
  Activity,
  HeartPulse,
  Thermometer,
  Waves,
  Hand,
  type LucideIcon,
} from 'lucide-react'

type Tone = 'good' | 'watch'

type Vital = {
  icon: LucideIcon
  title: string
  metric: string
  value: string
  status: string
  tone: Tone
}

const vitals: Vital[] = [
  {
    icon: Activity,
    title: 'Movement & Balance',
    metric: 'Step stability score',
    value: '92',
    status: 'Steady and strong',
    tone: 'good',
  },
  {
    icon: HeartPulse,
    title: 'Nervous System Stress',
    metric: 'HRV recovery rating',
    value: 'Good',
    status: 'Well recovered',
    tone: 'good',
  },
  {
    icon: Waves,
    title: 'Skin Conductance',
    metric: 'Stress level indicator',
    value: 'Low',
    status: 'Calm & relaxed',
    tone: 'good',
  },
  {
    icon: Thermometer,
    title: 'Body Temperature',
    metric: 'Comfort thermal range',
    value: '37.6°C',
    status: 'Slightly warm — stay cool',
    tone: 'watch',
  },
  {
    icon: Hand,
    title: 'Hand Tremor Level',
    metric: 'Micro-tremor stability',
    value: 'Stable',
    status: 'Minimal tremor detected',
    tone: 'good',
  },
]

const toneStyles: Record<Tone, { icon: string; dot: string; text: string }> = {
  good: {
    icon: 'bg-success/12 text-success',
    dot: 'bg-success',
    text: 'text-success',
  },
  watch: {
    icon: 'bg-warning/20 text-warning-foreground',
    dot: 'bg-warning',
    text: 'text-warning-foreground',
  },
}

export function VitalsSummary() {
  return (
    <section aria-label="Daily vitals summary" className="space-y-4">
      <h2 className="text-xl font-bold text-foreground">Today&apos;s Vitals</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vitals.map((vital) => {
          const tone = toneStyles[vital.tone]
          const Icon = vital.icon
          return (
            <article
              key={vital.title}
              className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 transition-colors hover:border-primary/30"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex size-11 items-center justify-center rounded-2xl ${tone.icon}`}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold leading-tight text-foreground">
                    {vital.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {vital.metric}
                  </p>
                </div>
              </div>

              <div className="mt-auto space-y-2">
                <p className="text-3xl font-extrabold text-foreground">
                  {vital.value}
                </p>
                <p className="flex items-center gap-2 text-sm font-medium">
                  <span
                    className={`size-2 rounded-full ${tone.dot}`}
                    aria-hidden="true"
                  />
                  <span className={tone.text}>{vital.status}</span>
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

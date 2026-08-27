import { Lightbulb, Snowflake, GlassWater } from 'lucide-react'

const tips = [
  {
    icon: Snowflake,
    text: 'Body temperature is slightly up — consider resting in a cool room for a little while.',
  },
  {
    icon: GlassWater,
    text: 'A glass of cool water can help you stay comfortable this afternoon.',
  },
]

export function SmartAlerts() {
  return (
    <section
      aria-label="Smart alerts and tips"
      className="space-y-4 rounded-3xl border border-warning/30 bg-warning/10 p-6"
    >
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-warning/25 text-warning-foreground">
          <Lightbulb className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-foreground">Gentle Tips</h2>
          <p className="text-sm text-muted-foreground">
            Small, easy things that may help you feel your best.
          </p>
        </div>
      </div>

      <ul className="space-y-3">
        {tips.map((tip) => {
          const Icon = tip.icon
          return (
            <li
              key={tip.text}
              className="flex items-start gap-3 rounded-2xl bg-card/70 p-4"
            >
              <Icon
                className="mt-0.5 size-5 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="text-base leading-relaxed text-foreground text-pretty">
                {tip.text}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

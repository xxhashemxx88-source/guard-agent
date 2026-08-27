import { STATUS_META, type PatientStatus } from "@/lib/ms-data"
import { cn } from "@/lib/utils"

export function StatusBadge({
  status,
  className,
  showDot = true,
}: {
  status: PatientStatus
  className?: string
  showDot?: boolean
}) {
  const meta = STATUS_META[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium",
        meta.tone,
        className,
      )}
    >
      {showDot && (
        <span className="relative flex size-1.5">
          <span className={cn("absolute inline-flex size-full rounded-full opacity-60 animate-ping", meta.dot)} />
          <span className={cn("relative inline-flex size-1.5 rounded-full", meta.dot)} />
        </span>
      )}
      {meta.label}
    </span>
  )
}

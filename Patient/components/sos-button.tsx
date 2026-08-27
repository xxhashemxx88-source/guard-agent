'use client'

import { useState } from 'react'
import { Phone, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SosButton() {
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)

  function handleNotify() {
    setSent(true)
  }

  function handleClose() {
    setOpen(false)
    // reset after the closing animation
    setTimeout(() => setSent(false), 200)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-destructive px-6 py-4 font-bold text-white shadow-lg shadow-destructive/30 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-destructive/30"
      >
        <Phone className="size-5" aria-hidden="true" />
        <span>SOS / Doctor Connect</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sos-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4"
        >
          <div className="w-full max-w-sm space-y-5 rounded-3xl border border-border bg-card p-6 text-center">
            {!sent ? (
              <>
                <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-destructive/12 text-destructive">
                  <Phone className="size-7" aria-hidden="true" />
                </span>
                <div className="space-y-1.5">
                  <h2
                    id="sos-title"
                    className="text-xl font-bold text-foreground"
                  >
                    Contact your medical team?
                  </h2>
                  <p className="text-base leading-relaxed text-muted-foreground text-pretty">
                    We&apos;ll instantly share your latest readings with your
                    care team so they can reach you.
                  </p>
                </div>
                <div className="flex flex-col gap-2.5">
                  <Button
                    onClick={handleNotify}
                    className="h-12 rounded-2xl bg-destructive text-base font-bold text-white hover:bg-destructive/90"
                  >
                    Notify my care team now
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={handleClose}
                    className="h-11 rounded-2xl text-base font-semibold"
                  >
                    Not now
                  </Button>
                </div>
              </>
            ) : (
              <>
                <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-success/15 text-success">
                  <Check className="size-7" aria-hidden="true" />
                </span>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-foreground">
                    Your care team has been notified
                  </h2>
                  <p className="text-base leading-relaxed text-muted-foreground text-pretty">
                    Someone will be in touch shortly. Try to stay calm and
                    comfortable — help is on the way.
                  </p>
                </div>
                <Button
                  onClick={handleClose}
                  className="h-12 w-full rounded-2xl text-base font-bold"
                >
                  <X className="size-4" aria-hidden="true" />
                  Close
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

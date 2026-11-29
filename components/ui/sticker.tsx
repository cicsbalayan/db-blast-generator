import * as React from "react"

import { cn } from "@/lib/utils"

/** A white die-cut card. Pass `step` to show its number in the sequence. */
export function Sticker({
  step,
  title,
  hint,
  action,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  step?: number
  title?: React.ReactNode
  hint?: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <section className={cn("sticker p-4 sm:p-5", className)} {...props}>
      {title && (
        <header className="mb-3.5 flex items-start gap-3">
          {step !== undefined && (
            <span
              aria-hidden
              className="grid size-8 shrink-0 -rotate-6 place-items-center rounded-full border-2 border-ink bg-sun font-display text-base leading-none font-bold"
            >
              {step}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <h2 className="text-xl leading-tight font-bold">{title}</h2>
            {hint && <p className="mt-0.5 text-sm text-ink-soft">{hint}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}

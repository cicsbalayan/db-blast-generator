"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/** An on/off switch with its label (and optional hint) beside it. */
export function Switch({
  checked,
  onChange,
  label,
  hint,
  className,
  disabled,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: React.ReactNode
  hint?: React.ReactNode
  className?: string
  disabled?: boolean
}) {
  const id = React.useId()
  return (
    <div className={cn("flex items-start gap-3", className)}>
      <button
        type="button"
        role="switch"
        id={id}
        aria-checked={checked}
        aria-describedby={hint ? `${id}-hint` : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-ink transition-colors disabled:opacity-50",
          checked ? "dept-gradient" : "bg-line"
        )}
      >
        <span
          aria-hidden
          className={cn(
            "inline-block size-5 rounded-full border-2 border-ink bg-card shadow-sm transition-transform",
            checked ? "translate-x-[1.3rem]" : "translate-x-0.5"
          )}
        />
      </button>
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="cursor-pointer font-display font-semibold"
        >
          {label}
        </label>
        {hint && (
          <p id={`${id}-hint`} className="text-sm text-ink-soft">
            {hint}
          </p>
        )}
      </div>
    </div>
  )
}

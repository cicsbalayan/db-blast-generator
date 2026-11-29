import * as React from "react"

import { cn } from "@/lib/utils"

const control =
  "w-full rounded-2xl border-2 border-line bg-card px-3.5 text-base text-ink transition-colors outline-none placeholder:text-ink-faint hover:border-ink-faint focus:border-ink focus:ring-4 focus:ring-sky/30 disabled:opacity-60"

export function Field({
  label,
  hint,
  error,
  className,
  children,
}: {
  label: React.ReactNode
  hint?: React.ReactNode
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <label className="block">
        <span className="font-display text-sm font-semibold">{label}</span>
        <span className="mt-1.5 block">{children}</span>
      </label>
      {error ? (
        <p role="alert" className="mt-1 text-sm font-semibold text-danger">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>
      )}
    </div>
  )
}

export function TextInput({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return <input className={cn(control, "h-11", className)} {...props} />
}

export function TextArea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(control, "min-h-28 py-2.5 leading-relaxed", className)}
      {...props}
    />
  )
}

/** A pill toggle used for picking one or many options. */
export function Chip({
  selected,
  className,
  ...props
}: React.ComponentProps<"button"> & { selected: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "rounded-full border-2 px-3.5 py-1.5 font-display text-sm font-semibold transition-[background-color,border-color,transform] active:translate-y-0.5",
        selected
          ? "border-ink dept-gradient text-dept-ink shadow-sticker"
          : "border-line bg-card text-ink-soft hover:border-ink-faint hover:text-ink",
        className
      )}
      {...props}
    />
  )
}

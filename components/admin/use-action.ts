"use client"

import * as React from "react"

import type { ActionResult } from "@/lib/admin/result"

export type ActionStatus =
  | { kind: "idle" }
  | { kind: "saved"; message: string }
  | { kind: "error"; message: string }

/**
 * Run a server action inside a transition and keep a short status message
 * for the UI ("Saved" or the error).
 */
export function useAction() {
  const [pending, startTransition] = React.useTransition()
  const [status, setStatus] = React.useState<ActionStatus>({ kind: "idle" })

  const run = React.useCallback(
    <T>(
      action: () => Promise<ActionResult<T>>,
      options: {
        success?: string
        onSuccess?: (data: T | undefined) => void
      } = {}
    ) => {
      startTransition(async () => {
        try {
          const result = await action()
          if (result.ok) {
            setStatus({ kind: "saved", message: options.success ?? "Saved" })
            options.onSuccess?.(result.data)
          } else {
            setStatus({ kind: "error", message: result.error })
          }
        } catch {
          setStatus({
            kind: "error",
            message:
              "Could not reach the server. Check your connection and try again.",
          })
        }
      })
    },
    []
  )

  const clear = React.useCallback(() => setStatus({ kind: "idle" }), [])
  return { pending, status, run, clear }
}

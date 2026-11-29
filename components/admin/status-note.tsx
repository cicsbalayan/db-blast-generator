import { RiCheckLine, RiErrorWarningLine } from "@remixicon/react"

import type { ActionStatus } from "@/components/admin/use-action"
import { cn } from "@/lib/utils"

export function StatusNote({
  status,
  className,
}: {
  status: ActionStatus
  className?: string
}) {
  if (status.kind === "idle") return null
  const ok = status.kind === "saved"
  return (
    <p
      role={ok ? "status" : "alert"}
      className={cn(
        "flex items-start gap-1.5 text-sm font-semibold",
        ok ? "text-[#167a5c]" : "text-danger",
        className
      )}
    >
      {ok ? (
        <RiCheckLine className="mt-0.5 size-4 shrink-0" />
      ) : (
        <RiErrorWarningLine className="mt-0.5 size-4 shrink-0" />
      )}
      {status.message}
    </p>
  )
}

"use client"

import * as React from "react"
import { RiDeleteBinLine } from "@remixicon/react"

import { Button, type ButtonProps } from "@/components/ui/button"

/** A delete button that asks for a second tap before it acts. */
export function ConfirmButton({
  label,
  confirmLabel = "Tap again to delete",
  onConfirm,
  ...props
}: Omit<ButtonProps, "onClick"> & {
  label: string
  confirmLabel?: string
  onConfirm: () => void
}) {
  const [armed, setArmed] = React.useState(false)

  React.useEffect(() => {
    if (!armed) return
    const timer = setTimeout(() => setArmed(false), 3500)
    return () => clearTimeout(timer)
  }, [armed])

  return (
    <Button
      variant="danger"
      size="sm"
      {...props}
      onClick={() => {
        if (armed) {
          setArmed(false)
          onConfirm()
        } else {
          setArmed(true)
        }
      }}
    >
      <RiDeleteBinLine />
      {armed ? confirmLabel : label}
    </Button>
  )
}
